import { connection } from "next/server";
import { auth } from "@/auth";
import { connectToDatabase } from "@/lib/db";
import { Doctor } from "@/models/Doctor";
import type { DoctorProfileFormData, IDoctor } from "@/types";

export const getDoctorProfileData = async (): Promise<DoctorProfileFormData | null> => {
  await connection();
  const session = await auth();

  if (!session?.user?.id) {
    return null;
  }

  try {
    await connectToDatabase();

    const doctor = await Doctor.findOne({ userId: session.user.id }).lean<IDoctor>();

    if (!doctor) {
      return null;
    }

    const galleryImages = (doctor.galleryImages || []).map((img) => ({
      id: img.id,
      url: img.url,
      title: img.title || undefined,
    }));

    return {
      bioSummary: doctor.bioSummary || "",
      bioFull: doctor.bioFull || "",
      phone: doctor.phone || "",
      address: doctor.address || doctor.location || "",
      visitFee: doctor.visitFee || 0,
      galleryImages,
    };
  } catch (error) {
    console.error("Error fetching doctor profile data:", error);
    return null;
  }
};

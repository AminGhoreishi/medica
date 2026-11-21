"use server";

import { revalidatePath } from "next/cache";
import { auth } from "@/auth";
import { connectToDatabase } from "@/lib/db";
import { Doctor } from "@/models/Doctor";
import type { ApiResponse } from "@/types";

export const toggleDoctorVerificationAction = async (
  doctorId: string
): Promise<ApiResponse<null>> => {
  const session = await auth();

  if (!session?.user?.id || session.user.role !== "admin") {
    return {
      success: false,
      data: null,
      message: "دسترسی غیرمجاز است.",
    };
  }

  if (!doctorId) {
    return {
      success: false,
      data: null,
      message: "شناسه پزشک نامعتبر است.",
    };
  }

  try {
    await connectToDatabase();

    const doctor = await Doctor.findById(doctorId);

    if (!doctor) {
      return {
        success: false,
        data: null,
        message: "پزشک مورد نظر یافت نشد.",
      };
    }

    doctor.isVerified = !doctor.isVerified;
    await doctor.save();

    revalidatePath("/admin/doctors");
    revalidatePath("/doctors");
    if (doctor.slug) {
      revalidatePath(`/doctor/${doctor.slug}`);
    }

    return {
      success: true,
      data: null,
      message: doctor.isVerified
        ? "وضعیت پزشک با موفقیت به فعال تغییر یافت."
        : "پزشک مورد نظر با موفقیت تعلیق شد.",
    };
  } catch {
    return {
      success: false,
      data: null,
      message: "خطایی در تغییر وضعیت پزشک رخ داد.",
    };
  }
};

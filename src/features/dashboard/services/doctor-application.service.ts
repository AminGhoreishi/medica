import { cache } from "react";
import { connection } from "next/server";
import { connectToDatabase } from "@/lib/db";
import { DoctorApplication } from "@/models/DoctorApplication";
import type { IDoctorApplication, UserDoctorApplicationView } from "@/types";

export const getUserDoctorApplication = cache(
  async (userId: string): Promise<UserDoctorApplicationView | null> => {
    if (!userId) {
      return null;
    }

    try {
      await connection();
      await connectToDatabase();

      const application = await DoctorApplication.findOne({ userId })
        .sort({ createdAt: -1 })
        .lean<IDoctorApplication>();

      if (!application) {
        return null;
      }

      return {
        id: application._id.toString(),
        fullName: application.fullName,
        medicalCouncilCode: application.medicalCouncilCode,
        specialty: application.specialty,
        specialtySlug: application.specialtySlug,
        phone: application.phone,
        address: application.address,
        visitFee: application.visitFee,
        bioSummary: application.bioSummary,
        status: application.status,
        rejectionReason: application.rejectionReason,
        createdAt: application.createdAt
          ? new Date(application.createdAt).toISOString()
          : new Date().toISOString(),
      };
    } catch (error) {
      console.error("Error fetching user doctor application:", error);
      return null;
    }
  }
);

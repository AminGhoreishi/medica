import { cache } from "react";
import { connection } from "next/server";
import { auth } from "@/auth";
import { connectToDatabase } from "@/lib/db";
import { User } from "@/models/User";
import { DoctorApplication } from "@/models/DoctorApplication";
import type { UserDashboardProfileSummary, UserProfileData } from "@/types";

const emptyProfile: UserDashboardProfileSummary = {
  name: "کاربر گرامی",
  phone: "شماره ثبت نشده",
  nationalCode: "ثبت نشده",
  isVerified: false,
};

export const getUserProfileData = cache(
  async (): Promise<UserProfileData | null> => {
    await connection();
    const session = await auth();

    if (!session?.user?.id) {
      return null;
    }

    try {
      await connectToDatabase();

      const userDoc = await User.findById(session.user.id).lean();

      if (!userDoc) {
        return null;
      }

      return {
        id: String(userDoc._id),
        name: userDoc.name,
        lastName: userDoc.lastName,
        phone: userDoc.phone,
        email: userDoc.email || "",
        role: userDoc.role,
        createdAt: userDoc.createdAt ? new Date(userDoc.createdAt).toISOString() : undefined,
      };
    } catch (error) {
      console.error("Error fetching user profile data:", error);
      return null;
    }
  }
);

export const getUserProfileSummary = cache(
  async (): Promise<UserDashboardProfileSummary> => {
    await connection();
    const session = await auth();

    if (!session?.user?.id) {
      return emptyProfile;
    }

    try {
      await connectToDatabase();

      const userDoc = await User.findById(session.user.id).lean();

      const fullName = userDoc
        ? `${userDoc.name} ${userDoc.lastName || ""}`.trim()
        : session.user.name || "کاربر گرامی";

      const userRole = userDoc?.role || (session.user as { role?: string }).role || "user";
      const hasPendingDoctorApplication =
        userRole !== "doctor"
          ? Boolean(
              await DoctorApplication.exists({
                userId: session.user.id,
                status: "pending",
              })
            )
          : false;

      return {
        name: fullName,
        phone: userDoc?.phone || session.user.email || "شماره ثبت نشده",
        nationalCode: "ثبت نشده",
        avatarUrl: session.user.image || "",
        isVerified: Boolean(userDoc),
        role: userRole,
        hasPendingDoctorApplication,
      };
    } catch (error) {
      console.error("Error fetching user profile summary:", error);
      return emptyProfile;
    }
  }
);

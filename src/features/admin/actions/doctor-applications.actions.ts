"use server";

import { revalidatePath } from "next/cache";
import { auth } from "@/auth";
import { connectToDatabase } from "@/lib/db";
import { User } from "@/models/User";
import { Doctor } from "@/models/Doctor";
import { DoctorApplication } from "@/models/DoctorApplication";
import type { ApiResponse } from "@/types";

export const approveDoctorApplicationAction = async (
  applicationId: string
): Promise<ApiResponse<null>> => {
  const session = await auth();

  if (!session?.user?.id || session.user.role !== "admin") {
    return {
      success: false,
      data: null,
      message: "دسترسی غیرمجاز است.",
    };
  }

  if (!applicationId) {
    return {
      success: false,
      data: null,
      message: "شناسه درخواست نامعتبر است.",
    };
  }

  try {
    await connectToDatabase();

    const application = await DoctorApplication.findById(applicationId);

    if (!application) {
      return {
        success: false,
        data: null,
        message: "درخواست مورد نظر یافت نشد.",
      };
    }

    if (application.status !== "pending") {
      return {
        success: false,
        data: null,
        message: "این درخواست قبلاً تعیین وضعیت شده است.",
      };
    }

    const user = await User.findById(application.userId);

    if (!user) {
      return {
        success: false,
        data: null,
        message: "کاربر متقاضی یافت نشد.",
      };
    }

    application.status = "approved";
    application.reviewedAt = new Date();
    application.reviewedBy = session.user.id;
    await application.save();

    user.role = "doctor";
    await user.save();

    const existingDoctor = await Doctor.findOne({
      $or: [
        { userId: user._id },
        { medicalCouncilCode: application.medicalCouncilCode },
      ],
    });

    if (!existingDoctor) {
      const doctorSlug = `dr-${application.medicalCouncilCode}-${user._id.toString().slice(-4)}`;

      const newDoctor = new Doctor({
        userId: user._id,
        name: application.fullName,
        specialty: application.specialty,
        specialtySlug: application.specialtySlug,
        rating: "۵.۰",
        ratingValue: 5.0,
        reviewCount: "۰",
        reviewCountValue: 0,
        location: application.address,
        address: application.address,
        phone: application.phone,
        visitFee: application.visitFee,
        imageUrl: session.user.image || "/images/doctor-mahdavi-hd.jpg",
        slug: doctorSlug,
        medicalCouncilCode: application.medicalCouncilCode,
        bioSummary:
          application.bioSummary ||
          `متخصص ${application.specialty}، نظام پزشکی: ${application.medicalCouncilCode}`,
        bioFull: application.bioSummary || undefined,
        isVerified: true,
        galleryImages: [],
      });

      await newDoctor.save();
    } else {
      existingDoctor.isVerified = true;
      await existingDoctor.save();
    }

    revalidatePath("/admin/doctor-applications");
    revalidatePath("/admin");
    revalidatePath("/dashboard");
    revalidatePath("/doctors");

    return {
      success: true,
      data: null,
      message: "درخواست پزشک با موفقیت تأیید شد و حساب کاربری ارتقا یافت.",
    };
  } catch (error) {
    console.error("Approve doctor application error:", error);
    return {
      success: false,
      data: null,
      message: "خطایی در تایید درخواست رخ داد. لطفاً دوباره تلاش کنید.",
    };
  }
};

export const rejectDoctorApplicationAction = async (
  applicationId: string,
  rejectionReason?: string
): Promise<ApiResponse<null>> => {
  const session = await auth();

  if (!session?.user?.id || session.user.role !== "admin") {
    return {
      success: false,
      data: null,
      message: "دسترسی غیرمجاز است.",
    };
  }

  if (!applicationId) {
    return {
      success: false,
      data: null,
      message: "شناسه درخواست نامعتبر است.",
    };
  }

  try {
    await connectToDatabase();

    const application = await DoctorApplication.findById(applicationId);

    if (!application) {
      return {
        success: false,
        data: null,
        message: "درخواست مورد نظر یافت نشد.",
      };
    }

    if (application.status !== "pending") {
      return {
        success: false,
        data: null,
        message: "این درخواست قبلاً تعیین وضعیت شده است.",
      };
    }

    application.status = "rejected";
    application.rejectionReason =
      rejectionReason?.trim() ||
      "مدارک یا شماره نظام پزشکی ارائه شده با سامانه نظام پزشکی مطابقت نداشت.";
    application.reviewedAt = new Date();
    application.reviewedBy = session.user.id;
    await application.save();

    revalidatePath("/admin/doctor-applications");
    revalidatePath("/admin");
    revalidatePath("/dashboard");

    return {
      success: true,
      data: null,
      message: "درخواست عضویت پزشک رد شد.",
    };
  } catch (error) {
    console.error("Reject doctor application error:", error);
    return {
      success: false,
      data: null,
      message: "خطایی در رد درخواست رخ داد. لطفاً دوباره تلاش کنید.",
    };
  }
};

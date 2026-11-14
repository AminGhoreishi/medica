"use server";

import { revalidatePath } from "next/cache";
import { auth } from "@/auth";
import { connectToDatabase, checkRateLimit } from "@/lib";
import { Doctor } from "@/models/Doctor";
import { doctorProfileSchema } from "../schemas/doctor-profile.schema";
import type { ApiResponse, DoctorProfileFormData } from "@/types";

export const updateDoctorProfileAction = async (
  formData: DoctorProfileFormData
): Promise<ApiResponse<boolean>> => {
  const session = await auth();

  if (!session?.user?.id) {
    return {
      success: false,
      message: "لطفاً ابتدا وارد حساب کاربری خود شوید.",
      data: false,
    };
  }

  if (session.user.role !== "doctor") {
    return {
      success: false,
      message: "شما مجوز ویرایش اطلاعات پزشک را ندارید.",
      data: false,
    };
  }

  const rateLimitResult = checkRateLimit(`profile:update:${session.user.id}`, {
    limit: 10,
    windowMs: 60 * 1000,
  });

  if (!rateLimitResult.isAllowed) {
    return {
      success: false,
      message: `تعداد درخواست‌های شما بیش از حد مجاز است. لطفاً ${rateLimitResult.retryAfterSeconds} ثانیه دیگر دوباره امتحان کنید.`,
      data: false,
    };
  }

  const validationResult = doctorProfileSchema.safeParse(formData);

  if (!validationResult.success) {
    const firstErrorMessage =
      validationResult.error.issues[0]?.message ?? "اطلاعات ارسالی نامعتبر است.";
    return {
      success: false,
      message: firstErrorMessage,
      data: false,
    };
  }

  const validatedData = validationResult.data;

  try {
    await connectToDatabase();

    const doctor = await Doctor.findOne({ userId: session.user.id });

    if (!doctor) {
      return {
        success: false,
        message: "پروفایل پزشک برای ثبت اطلاعات یافت نشد.",
        data: false,
      };
    }

    doctor.bioSummary = validatedData.bioSummary || undefined;
    doctor.bioFull = validatedData.bioFull || undefined;
    doctor.phone = validatedData.phone || undefined;
    doctor.address = validatedData.address || undefined;
    if (validatedData.address) {
      doctor.location = validatedData.address;
    }
    doctor.visitFee = validatedData.visitFee;
    doctor.galleryImages = validatedData.galleryImages;

    await doctor.save();

    revalidatePath("/doctor-dashboard/profile");
    revalidatePath("/doctor-dashboard");
    if (doctor.slug) {
      revalidatePath(`/doctor/${doctor.slug}`);
    }

    return {
      success: true,
      message: "اطلاعات پروفایل و مطب با موفقیت ذخیره شد.",
      data: true,
    };
  } catch (error) {
    console.error("Update doctor profile error:", error);
    return {
      success: false,
      message: "خطا در برقراری ارتباط با پایگاه داده. لطفاً دوباره تلاش کنید.",
      data: false,
    };
  }
};

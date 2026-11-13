"use server";

import { revalidatePath } from "next/cache";
import { auth } from "@/auth";
import { connectToDatabase, checkRateLimit } from "@/lib";
import { Doctor } from "@/models/Doctor";
import { DoctorSchedule } from "@/models/DoctorSchedule";
import { DEFAULT_SCHEDULE_DATA } from "../constants";
import { doctorScheduleSchema } from "../schemas";
import type { ApiResponse, DoctorWeeklyScheduleData } from "@/types";

export const getDoctorScheduleAction = async (): Promise<
  ApiResponse<DoctorWeeklyScheduleData | null>
> => {
  const session = await auth();

  if (!session?.user?.id || session.user.role !== "doctor") {
    return { success: false, data: null };
  }

  try {
    await connectToDatabase();

    const doctor = await Doctor.findOne({ userId: session.user.id });

    if (!doctor) {
      return { success: true, data: null };
    }

    const scheduleDoc = await DoctorSchedule.findOne({ doctorId: doctor._id }).lean();

    if (!scheduleDoc) {
      return { success: true, data: DEFAULT_SCHEDULE_DATA };
    }

    return {
      success: true,
      data: {
        isBookingActive: scheduleDoc.isBookingActive ?? true,
        generalSettings: scheduleDoc.generalSettings,
        days: scheduleDoc.days,
        vacations: scheduleDoc.vacations,
      },
    };
  } catch (error) {
    console.error("Fetch schedule error:", error);
    return { success: false, data: null };
  }
};

export const saveDoctorScheduleAction = async (
  scheduleData: DoctorWeeklyScheduleData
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
      message: "شما مجوز دسترسی به این بخش را ندارید.",
      data: false,
    };
  }

  const rateLimitResult = checkRateLimit(`schedule:save:${session.user.id}`, {
    limit: 5,
    windowMs: 60 * 1000,
  });

  if (!rateLimitResult.isAllowed) {
    return {
      success: false,
      message: `تعداد درخواست‌های شما بیش از حد مجاز است. لطفاً ${rateLimitResult.retryAfterSeconds} ثانیه دیگر دوباره امتحان کنید.`,
      data: false,
    };
  }

  const validation = doctorScheduleSchema.safeParse(scheduleData);

  if (!validation.success) {
    const firstError = validation.error.issues[0]?.message ?? "داده‌های ورودی نامعتبر است.";
    return {
      success: false,
      message: firstError,
      data: false,
    };
  }

  const validatedData = validation.data;

  try {
    await connectToDatabase();

    const doctor = await Doctor.findOne({ userId: session.user.id });

    if (!doctor) {
      return {
        success: false,
        message: "پروفایل پزشک برای ثبت برنامه یافت نشد.",
        data: false,
      };
    }

    await DoctorSchedule.findOneAndUpdate(
      { doctorId: doctor._id },
      {
        $set: {
          isBookingActive: validatedData.isBookingActive,
          generalSettings: validatedData.generalSettings,
          days: validatedData.days,
          vacations: validatedData.vacations,
        },
      },
      { upsert: true, new: true }
    );

    if (doctor.slug) {
      revalidatePath(`/doctor/${doctor.slug}`);
    }
    revalidatePath("/doctor-dashboard/schedule");

    return {
      success: true,
      message: "برنامه کاری با موفقیت در دیتابیس ذخیره شد.",
      data: true,
    };
  } catch (error) {
    console.error("Save schedule error:", error);
    return {
      success: false,
      message: "خطا در برقراری ارتباط با پایگاه داده.",
      data: false,
    };
  }
};

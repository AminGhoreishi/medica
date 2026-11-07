"use server";

import { revalidatePath } from "next/cache";
import { auth } from "@/auth";
import { connectToDatabase } from "@/lib/db";
import { Doctor } from "@/models/Doctor";
import { DoctorSchedule } from "@/models/DoctorSchedule";
import type { ApiResponse, DoctorWeeklyScheduleData } from "@/types";

export const getDoctorScheduleAction = async (): Promise<
  ApiResponse<DoctorWeeklyScheduleData | null>
> => {
  const session = await auth();

  if (!session?.user) {
    return { success: false, data: null };
  }

  try {
    await connectToDatabase();

    const rawName = session.user.name?.trim() || "";
    const nameWithoutPrefix = rawName.replace(/^دکتر\s+/, "");

    const doctor = await Doctor.findOne({
      $or: [
        { name: rawName },
        { name: `دکتر ${rawName}` },
        { name: { $regex: new RegExp(nameWithoutPrefix, "i") } },
      ],
    });

    if (!doctor) {
      return { success: true, data: null };
    }

    const scheduleDoc = await DoctorSchedule.findOne({ doctorId: doctor._id }).lean();

    if (!scheduleDoc) {
      return { success: true, data: null };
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

  if (!session?.user) {
    return {
      success: false,
      message: "لطفاً ابتدا وارد حساب کاربری خود شوید.",
      data: false,
    };
  }

  try {
    await connectToDatabase();

    const rawName = session.user.name?.trim() || "";
    const nameWithoutPrefix = rawName.replace(/^دکتر\s+/, "");

    let doctor = await Doctor.findOne({
      $or: [
        { name: rawName },
        { name: `دکتر ${rawName}` },
        { name: { $regex: new RegExp(nameWithoutPrefix, "i") } },
      ],
    });

    if (!doctor) {
      doctor = await Doctor.findOne();
    }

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
          isBookingActive: scheduleData.isBookingActive,
          generalSettings: scheduleData.generalSettings,
          days: scheduleData.days,
          vacations: scheduleData.vacations,
        },
      },
      { upsert: true, new: true }
    );

    if (doctor.slug) {
      revalidatePath(`/doctor/${doctor.slug}`);
    }
    revalidatePath("/doctor-dashboard/schedule");
    revalidatePath("/doctors");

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


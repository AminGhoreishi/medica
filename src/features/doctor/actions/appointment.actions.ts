"use server";

import mongoose from "mongoose";
import { revalidatePath } from "next/cache";
import { toGregorian } from "jalaali-js";
import { auth } from "@/auth";
import { connectToDatabase } from "@/lib/db";
import { Doctor } from "@/models/Doctor";
import { Appointment } from "@/models/Appointment";
import { toEnglishDigits } from "@/utils";
import { createAppointmentActionSchema } from "../schemas/booking.schema";
import type {
  ApiResponse,
  CreateAppointmentInput,
  CreateAppointmentResult,
} from "@/types";

export const createAppointmentAction = async (
  input: CreateAppointmentInput
): Promise<ApiResponse<CreateAppointmentResult | null>> => {
  const validationResult = createAppointmentActionSchema.safeParse(input);

  if (!validationResult.success) {
    const firstErrorMessage =
      validationResult.error.issues[0]?.message ?? "اطلاعات ارسالی نامعتبر است";
    return {
      success: false,
      data: null,
      message: firstErrorMessage,
    };
  }

  const { data: validated } = validationResult;

  try {
    await connectToDatabase();

    const doctor = await Doctor.findOne({ slug: validated.doctorSlug }).lean<{
      _id: mongoose.Types.ObjectId;
      slug: string;
      name: string;
    }>();

    if (!doctor) {
      return {
        success: false,
        data: null,
        message: "پزشک مورد نظر یافت نشد",
      };
    }

    const duplicate = await Appointment.findOne({
      doctorId: doctor._id,
      jalaliDate: validated.jalaliDate,
      timeSlot: validated.timeSlot,
      status: { $in: ["confirmed", "pending"] },
    });

    if (duplicate) {
      return {
        success: false,
        data: null,
        message: "متاسفانه این ساعت نوبت قبلاً توسط شخص دیگری رزرو شده است",
      };
    }

    const [jy, jm, jd] = validated.jalaliDate.split("-").map(Number);
    const { gy, gm, gd } = toGregorian(jy ?? 1404, jm ?? 1, jd ?? 1);
    const appointmentDate = new Date(Date.UTC(gy, gm - 1, gd, 0, 0, 0));

    let trackingCode = `DOC-${Math.floor(100000 + Math.random() * 900000)}`;
    let isUnique = false;
    let attempts = 0;

    while (!isUnique && attempts < 5) {
      const existing = await Appointment.findOne({ trackingCode }).lean();
      if (!existing) {
        isUnique = true;
        break;
      }
      trackingCode = `DOC-${Math.floor(100000 + Math.random() * 900000)}`;
      attempts++;
    }

    const session = await auth();
    const currentUserId = session?.user?.id;
    const userId =
      currentUserId && mongoose.Types.ObjectId.isValid(currentUserId)
        ? new mongoose.Types.ObjectId(currentUserId)
        : undefined;

    await Appointment.create({
      doctorId: doctor._id,
      userId,
      patientName: validated.patientName,
      patientPhone: toEnglishDigits(validated.patientPhone),
      nationalCode: validated.nationalCode ? toEnglishDigits(validated.nationalCode) : undefined,
      serviceType: "ویزیت عمومی",
      appointmentDate,
      jalaliDate: validated.jalaliDate,
      timeSlot: validated.timeSlot,
      status: "confirmed",
      trackingCode,
      fee: 0,
      paymentStatus: "pay_at_clinic",
      notes: validated.notes || undefined,
    });

    revalidatePath(`/doctor/${doctor.slug}`);
    revalidatePath("/doctor-dashboard");

    return {
      success: true,
      data: { trackingCode },
      message: "نوبت شما با موفقیت ثبت شد",
    };
  } catch (error) {
    console.error("Error creating appointment:", error);
    return {
      success: false,
      data: null,
      message: "خطایی در ثبت نوبت رخ داد. لطفاً دوباره تلاش کنید",
    };
  }
};

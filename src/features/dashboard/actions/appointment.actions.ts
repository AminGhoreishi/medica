"use server";

import mongoose from "mongoose";
import { revalidatePath } from "next/cache";
import { auth } from "@/auth";
import { connectToDatabase } from "@/lib/db";
import { checkRateLimit } from "@/lib/rate-limit";
import { Appointment } from "@/models/Appointment";
import type { ApiResponse, CancelAppointmentInput } from "@/types";

export const cancelAppointmentAction = async (
  input: CancelAppointmentInput
): Promise<ApiResponse<null>> => {
  const session = await auth();

  if (!session?.user?.id) {
    return {
      success: false,
      data: null,
      message: "لطفاً ابتدا وارد حساب کاربری خود شوید.",
    };
  }

  const rateLimit = checkRateLimit(`cancel-appointment-${session.user.id}`, {
    limit: 10,
    windowMs: 15 * 60 * 1000,
  });

  if (!rateLimit.isAllowed) {
    return {
      success: false,
      data: null,
      message: "تعداد درخواست‌های لغو نوبت بیش از حد مجاز است. لطفاً کمی بعد تلاش کنید.",
    };
  }

  if (!input.appointmentId || !mongoose.Types.ObjectId.isValid(input.appointmentId)) {
    return {
      success: false,
      data: null,
      message: "شناسه نوبت نامعتبر است.",
    };
  }

  try {
    await connectToDatabase();

    const appointment = await Appointment.findById(input.appointmentId);

    if (!appointment) {
      return {
        success: false,
        data: null,
        message: "نوبت مورد نظر یافت نشد.",
      };
    }

    if (!appointment.userId || appointment.userId.toString() !== session.user.id) {
      return {
        success: false,
        data: null,
        message: "شما مجوز لغو این نوبت را ندارید.",
      };
    }

    if (appointment.status === "cancelled") {
      return {
        success: false,
        data: null,
        message: "این نوبت قبلاً لغو شده است.",
      };
    }

    if (appointment.status === "completed") {
      return {
        success: false,
        data: null,
        message: "نوبت‌های پایان‌یافته امکان لغو ندارند.",
      };
    }

    appointment.status = "cancelled";
    appointment.cancelledBy = "patient";
    appointment.cancelledAt = new Date();
    appointment.cancellationReason =
      input.reason?.trim() || "لغو شده توسط بیمار از طریق پیشخوان";

    await appointment.save();

    revalidatePath("/dashboard/appointments");
    revalidatePath("/dashboard");
    revalidatePath("/doctor-dashboard");
    revalidatePath("/doctor-dashboard/appointment");

    return {
      success: true,
      data: null,
      message: "نوبت شما با موفقیت لغو شد.",
    };
  } catch (error) {
    console.error("Cancel appointment error:", error);
    return {
      success: false,
      data: null,
      message: "خطایی در لغو نوبت رخ داد. لطفاً مجدداً تلاش کنید.",
    };
  }
};
"use server";

import { revalidatePath } from "next/cache";
import { auth } from "@/auth";
import { connectToDatabase } from "@/lib/db";
import { Appointment } from "@/models/Appointment";
import type { ApiResponse, UpdateAdminAppointmentStatusInput } from "@/types";

export const updateAdminAppointmentStatusAction = async (
  input: UpdateAdminAppointmentStatusInput
): Promise<ApiResponse<null>> => {
  const session = await auth();

  if (!session?.user?.id || session.user.role !== "admin") {
    return {
      success: false,
      data: null,
      message: "دسترسی غیرمجاز است.",
    };
  }

  if (!input.appointmentId) {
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

    appointment.status = input.status;

    if (input.status === "cancelled") {
      appointment.cancelledBy = "system";
      appointment.cancelledAt = new Date();
      appointment.cancellationReason = "لغو توسط مدیر سامانه";
    }

    await appointment.save();

    revalidatePath("/admin/appointments");
    revalidatePath("/admin");

    const statusMessages: Record<UpdateAdminAppointmentStatusInput["status"], string> = {
      confirmed: "نوبت با موفقیت تایید شد.",
      completed: "وضعیت نوبت به انجام‌شده تغییر یافت.",
      cancelled: "نوبت با موفقیت لغو شد.",
    };

    return {
      success: true,
      data: null,
      message: statusMessages[input.status],
    };
  } catch {
    return {
      success: false,
      data: null,
      message: "خطایی در بروزرسانی وضعیت نوبت رخ داد.",
    };
  }
};

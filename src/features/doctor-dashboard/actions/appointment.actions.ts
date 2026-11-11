"use server";

import mongoose from "mongoose";
import { revalidatePath } from "next/cache";
import { toGregorian } from "jalaali-js";
import { connectToDatabase } from "@/lib/db";
import { Doctor } from "@/models/Doctor";
import { Appointment } from "@/models/Appointment";
import { auth } from "@/auth";
import { toEnglishDigits } from "@/utils";
import type {
  ApiResponse,
  UpdateAppointmentStatusInput,
  CreateManualAppointmentInput,
} from "@/types";

export const updateAppointmentStatusAction = async (
  input: UpdateAppointmentStatusInput
): Promise<ApiResponse<null>> => {
  if (!input.appointmentId || !mongoose.Types.ObjectId.isValid(input.appointmentId)) {
    return {
      success: false,
      data: null,
      message: "شناسه نوبت نامعتبر است",
    };
  }

  try {
    await connectToDatabase();

    const updated = await Appointment.findByIdAndUpdate(
      input.appointmentId,
      { status: input.status },
      { new: true }
    );

    if (!updated) {
      return {
        success: false,
        data: null,
        message: "نوبت مورد نظر یافت نشد",
      };
    }

    revalidatePath("/doctor-dashboard");
    revalidatePath("/doctor-dashboard/appointment");

    return {
      success: true,
      data: null,
      message: "وضعیت نوبت با موفقیت بروزرسانی شد",
    };
  } catch (error) {
    console.error("Error updating appointment status:", error);
    return {
      success: false,
      data: null,
      message: "خطایی در بروزرسانی وضعیت نوبت رخ داد",
    };
  }
};

export const createManualAppointmentAction = async (
  input: CreateManualAppointmentInput
): Promise<ApiResponse<{ trackingCode: string } | null>> => {
  if (!input.patientName.trim() || !input.patientPhone.trim() || !input.jalaliDate) {
    return {
      success: false,
      data: null,
      message: "اطلاعات بیمار و زمان نوبت الزامی است",
    };
  }

  try {
    await connectToDatabase();
    const session = await auth();

    const doctorDoc = session?.user?.id
      ? (await Doctor.findOne({ userId: session.user.id }).lean()) ||
        (session?.user?.email ? await Doctor.findOne({ email: session.user.email }).lean() : null)
      : null;

    if (!doctorDoc) {
      return {
        success: false,
        data: null,
        message: "پزشک معالج یافت نشد",
      };
    }

    const [jy, jm, jd] = input.jalaliDate.split("-").map(Number);
    const { gy, gm, gd } = toGregorian(jy ?? 1404, jm ?? 1, jd ?? 1);
    const appointmentDate = new Date(Date.UTC(gy, gm - 1, gd, 0, 0, 0));

    const trackingCode = `DOC-${Math.floor(100000 + Math.random() * 900000)}`;

    await Appointment.create({
      doctorId: doctorDoc._id,
      patientName: input.patientName.trim(),
      patientPhone: toEnglishDigits(input.patientPhone.trim()),
      nationalCode: input.nationalCode ? toEnglishDigits(input.nationalCode.trim()) : undefined,
      serviceType: input.serviceType || "ویزیت حضوری مطب",
      appointmentDate,
      jalaliDate: input.jalaliDate,
      timeSlot: input.timeSlot,
      status: "confirmed",
      trackingCode,
      fee: 0,
      paymentStatus: "pay_at_clinic",
      notes: input.notes?.trim() || undefined,
    });

    revalidatePath("/doctor-dashboard");
    revalidatePath("/doctor-dashboard/appointment");
    revalidatePath(`/doctor/${doctorDoc.slug}`);

    return {
      success: true,
      data: { trackingCode },
      message: "نوبت جدید با موفقیت ثبت شد",
    };
  } catch (error) {
    console.error("Error creating manual appointment:", error);
    return {
      success: false,
      data: null,
      message: "خطایی در ثبت نوبت رخ داد",
    };
  }
};


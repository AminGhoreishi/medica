import { connection } from "next/server";
import { auth } from "@/auth";
import { connectToDatabase } from "@/lib/db";
import { Doctor } from "@/models/Doctor";
import { DoctorSchedule } from "@/models/DoctorSchedule";
import { DEFAULT_SCHEDULE_DATA } from "../constants";
import type { DoctorWeeklyScheduleData } from "@/types";

export const getDoctorSchedule = async (): Promise<DoctorWeeklyScheduleData> => {
  await connection();
  const session = await auth();

  if (!session?.user?.id || session.user.role !== "doctor") {
    return DEFAULT_SCHEDULE_DATA;
  }

  try {
    await connectToDatabase();

    const doctor = await Doctor.findOne({ userId: session.user.id }).lean();

    if (!doctor) {
      return DEFAULT_SCHEDULE_DATA;
    }

    const scheduleDoc = await DoctorSchedule.findOne({ doctorId: doctor._id }).lean();

    if (!scheduleDoc) {
      return DEFAULT_SCHEDULE_DATA;
    }

    return {
      isBookingActive: scheduleDoc.isBookingActive ?? true,
      generalSettings: scheduleDoc.generalSettings,
      days: scheduleDoc.days,
      vacations: scheduleDoc.vacations,
    };
  } catch (error) {
    console.error("Error fetching doctor schedule:", error);
    return DEFAULT_SCHEDULE_DATA;
  }
};

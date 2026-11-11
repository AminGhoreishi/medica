import type { Types } from "mongoose";
import { connectToDatabase } from "@/lib/db";
import { Doctor } from "@/models/Doctor";
import { Appointment } from "@/models/Appointment";
import { auth } from "@/auth";
import {
  getCurrentJalaaliDate,
  formatJalaaliFullText,
} from "@/utils";
import {
  DOCTOR_APPOINTMENTS_PER_PAGE,
  DOCTOR_APPOINTMENT_STATUS_LABELS,
} from "../constants";
import type {
  DoctorAppointmentItem,
  DoctorAppointmentsFilterParams,
  DoctorAppointmentsResult,
  DoctorAppointmentStatus,
  DoctorAppointmentStatusTab,
  DoctorAppointmentDailyStats,
  IAppointment,
  AppointmentQueryFilter,
} from "@/types";

const STATUS_KEYS: readonly (DoctorAppointmentStatus | "all")[] = [
  "all",
  "confirmed",
  "completed",
  "pending",
  "cancel-request",
  "cancelled",
  "no-show",
];

export const getDoctorAppointments = async (
  params: DoctorAppointmentsFilterParams = {}
): Promise<DoctorAppointmentsResult> => {
  const today = getCurrentJalaaliDate();
  const activeDateStr = params.date || today.dateStr;
  const activeDateText = formatJalaaliFullText(activeDateStr);
  const pageNumber = Math.max(1, parseInt(params.page || "1", 10) || 1);

  try {
    await connectToDatabase();
    const session = await auth();

    const doctorDoc = session?.user?.id
      ? (await Doctor.findOne({ userId: session.user.id }).lean()) ||
        (session?.user?.email ? await Doctor.findOne({ email: session.user.email }).lean() : null)
      : null;

    const doctorId = doctorDoc?._id;

    const baseFilter: AppointmentQueryFilter = {};
    if (doctorId) {
      baseFilter.doctorId = doctorId;
    }

    if (params.timeRange !== "all") {
      baseFilter.jalaliDate = activeDateStr;
    }

    if (params.search) {
      baseFilter.$or = [
        { patientName: { $regex: params.search, $options: "i" } },
        { trackingCode: { $regex: params.search, $options: "i" } },
        { nationalCode: { $regex: params.search, $options: "i" } },
      ];
    }

    const todayFilter: AppointmentQueryFilter = {
      ...(doctorId ? { doctorId } : {}),
      jalaliDate: today.dateStr,
    };

    const [todayAll, todayCompleted, todayPending, todayCancelled] = await Promise.all([
      Appointment.countDocuments(todayFilter),
      Appointment.countDocuments({ ...todayFilter, status: "completed" }),
      Appointment.countDocuments({ ...todayFilter, status: { $in: ["confirmed", "pending"] } }),
      Appointment.countDocuments({ ...todayFilter, status: { $in: ["cancelled", "no-show"] } }),
    ]);

    const activeFilter: AppointmentQueryFilter = {
      ...baseFilter,
    };

    if (params.status && params.status !== "all") {
      activeFilter.status = params.status as IAppointment["status"];
    }

    const [totalResults, docs] = await Promise.all([
      Appointment.countDocuments(activeFilter),
      Appointment.find(activeFilter)
        .sort({ timeSlot: 1 })
        .skip((pageNumber - 1) * DOCTOR_APPOINTMENTS_PER_PAGE)
        .limit(DOCTOR_APPOINTMENTS_PER_PAGE)
        .lean<Array<IAppointment & { _id: Types.ObjectId }>>(),
    ]);

    const tabs: DoctorAppointmentStatusTab[] = await Promise.all(
      STATUS_KEYS.map(async (key) => ({
        id: key,
        label: DOCTOR_APPOINTMENT_STATUS_LABELS[key],
        count:
          key === "all"
            ? await Appointment.countDocuments(baseFilter)
            : await Appointment.countDocuments({ ...baseFilter, status: key as IAppointment["status"] }),
      }))
    );

    const appointments: DoctorAppointmentItem[] = docs.map((doc) => ({
      id: String(doc._id),
      patientName: doc.patientName,
      serviceType: doc.serviceType,
      nationalCode: doc.nationalCode,
      date: doc.jalaliDate,
      time: doc.timeSlot,
      phone: doc.patientPhone,
      status: doc.status as DoctorAppointmentStatus,
      trackingCode: doc.trackingCode,
      notes: doc.notes,
      fee: doc.fee,
    }));

    return {
      appointments,
      tabs,
      stats: {
        totalToday: todayAll,
        completedToday: todayCompleted,
        pendingToday: todayPending,
        cancelledToday: todayCancelled,
      },
      totalPages: Math.max(1, Math.ceil(totalResults / DOCTOR_APPOINTMENTS_PER_PAGE)),
      totalResults,
      currentPage: pageNumber,
      activeDateStr,
      activeDateText,
    };
  } catch (error) {
    console.error("Error fetching doctor appointments:", error);
  }

  return {
    appointments: [],
    tabs: STATUS_KEYS.map((key) => ({
      id: key,
      label: DOCTOR_APPOINTMENT_STATUS_LABELS[key],
      count: 0,
    })),
    stats: {
      totalToday: 0,
      completedToday: 0,
      pendingToday: 0,
      cancelledToday: 0,
    },
    totalPages: 1,
    totalResults: 0,
    currentPage: pageNumber,
    activeDateStr,
    activeDateText,
  };
};

export const getDoctorAppointmentStats = async (): Promise<DoctorAppointmentDailyStats> => {
  const today = getCurrentJalaaliDate();

  try {
    await connectToDatabase();
    const session = await auth();

    const doctorDoc = session?.user?.id
      ? (await Doctor.findOne({ userId: session.user.id }).lean()) ||
        (session?.user?.email ? await Doctor.findOne({ email: session.user.email }).lean() : null)
      : null;

    const doctorId = doctorDoc?._id;

    const todayFilter: AppointmentQueryFilter = {
      ...(doctorId ? { doctorId } : {}),
      jalaliDate: today.dateStr,
    };

    const [todayAll, todayCompleted, todayPending, todayCancelled] = await Promise.all([
      Appointment.countDocuments(todayFilter),
      Appointment.countDocuments({ ...todayFilter, status: "completed" }),
      Appointment.countDocuments({ ...todayFilter, status: { $in: ["confirmed", "pending"] } }),
      Appointment.countDocuments({ ...todayFilter, status: { $in: ["cancelled", "no-show"] } }),
    ]);

    return {
      totalToday: todayAll,
      completedToday: todayCompleted,
      pendingToday: todayPending,
      cancelledToday: todayCancelled,
    };
  } catch (error) {
    console.error("Error fetching doctor appointment stats:", error);
    return {
      totalToday: 0,
      completedToday: 0,
      pendingToday: 0,
      cancelledToday: 0,
    };
  }
};

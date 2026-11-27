import { connection } from "next/server";
import { connectToDatabase } from "@/lib/db";
import { User } from "@/models/User";
import { Doctor } from "@/models/Doctor";
import { Appointment } from "@/models/Appointment";
import { DoctorApplication } from "@/models/DoctorApplication";
import type {
  AdminOverviewData,
  AdminOverviewRecentApplication,
  AdminOverviewRecentAppointment,
  IDoctorApplication,
  PopulatedAppointment,
} from "@/types";

const extractDoctorName = (doctor: PopulatedAppointment["doctorId"]): string => {
  if (doctor && typeof doctor === "object" && "name" in doctor && typeof doctor.name === "string") {
    return doctor.name;
  }
  return "پزشک نامشخص";
};

export const getAdminOverviewData = async (): Promise<AdminOverviewData> => {
  await connection();
  await connectToDatabase();

  const [
    usersCount,
    doctorsCount,
    verifiedDoctorsCount,
    appointmentsCount,
    pendingAppointmentsCount,
    confirmedAppointmentsCount,
    completedAppointmentsCount,
    cancelledAppointmentsCount,
    pendingDoctorApplicationsCount,
    recentApplicationDocs,
    recentAppointmentDocs,
  ] = await Promise.all([
    User.countDocuments({}),
    Doctor.countDocuments({}),
    Doctor.countDocuments({ isVerified: true }),
    Appointment.countDocuments({}),
    Appointment.countDocuments({ status: "pending" }),
    Appointment.countDocuments({ status: "confirmed" }),
    Appointment.countDocuments({ status: "completed" }),
    Appointment.countDocuments({ status: "cancelled" }),
    DoctorApplication.countDocuments({ status: "pending" }),
    DoctorApplication.find({})
      .sort({ createdAt: -1 })
      .limit(5)
      .lean<IDoctorApplication[]>(),
    Appointment.find({})
      .sort({ createdAt: -1 })
      .limit(5)
      .populate({ path: "doctorId", select: "name" })
      .lean<PopulatedAppointment[]>(),
  ]);

  const recentApplications: AdminOverviewRecentApplication[] = recentApplicationDocs.map((doc) => ({
    id: doc._id.toString(),
    fullName: doc.fullName,
    specialty: doc.specialty,
    medicalCouncilCode: doc.medicalCouncilCode,
    status: doc.status,
    createdAt: doc.createdAt ? new Date(doc.createdAt).toISOString() : new Date().toISOString(),
  }));

  const recentAppointments: AdminOverviewRecentAppointment[] = recentAppointmentDocs.map((doc) => ({
    id: doc._id.toString(),
    patientName: doc.patientName,
    doctorName: extractDoctorName(doc.doctorId),
    jalaliDate: doc.jalaliDate,
    timeSlot: doc.timeSlot,
    status: doc.status,
    trackingCode: doc.trackingCode,
  }));

  return {
    counts: {
      usersCount,
      doctorsCount,
      verifiedDoctorsCount,
      appointmentsCount,
      pendingAppointmentsCount,
      confirmedAppointmentsCount,
      completedAppointmentsCount,
      cancelledAppointmentsCount,
      pendingDoctorApplicationsCount,
    },
    recentApplications,
    recentAppointments,
  };
};

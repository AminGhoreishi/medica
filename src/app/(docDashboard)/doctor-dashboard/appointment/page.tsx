import { DoctorAppointmentsManagementContainer } from "@/features/doctor-dashboard";
import type { Metadata } from "next";
import type { DoctorDashboardPageSearchParams } from "@/types";

export const metadata: Metadata = {
  title: "مدیریت نوبت‌ها | پنل مدیریت پزشک",
  description: "مدیریت نوبت‌های بیماران، ثبت نوبت حضوری و پیگیری وضعیت ویزیت‌ها",
};

export default function DoctorDashboardAppointmentPage({
  searchParams,
}: {
  searchParams: Promise<DoctorDashboardPageSearchParams>;
}) {
  return <DoctorAppointmentsManagementContainer searchParams={searchParams} />;
}


import { Suspense } from "react";
import type { Metadata } from "next";
import {
  UserDashboardAppointmentsContainer,
  UserDashboardAppointmentsSkeleton,
} from "@/features/dashboard";

export const metadata: Metadata = {
  title: "نوبت‌های من | پیشخوان کاربری",
  description: "مشاهده، پیگیری وضعیت و مدیریت نوبت‌های ویزیت حضوری و آنلاین شما در پزشک‌یاب",
};

export default function DashboardAppointmentsPage() {
  return (
    <Suspense fallback={<UserDashboardAppointmentsSkeleton />}>
      <UserDashboardAppointmentsContainer />
    </Suspense>
  );
}

import { Suspense } from "react";
import {
  AdminAppointmentsContainer,
  AdminAppointmentsSkeleton,
} from "@/features/admin";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "مدیریت نوبت‌ها | مدیریت پزشک‌یاب",
  description: "مدیریت کلیه نوبت‌های ثبت‌شده در سامانه",
};

export default function AdminAppointmentsPage() {
  return (
    <Suspense fallback={<AdminAppointmentsSkeleton />}>
      <AdminAppointmentsContainer />
    </Suspense>
  );
}

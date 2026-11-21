import { Suspense } from "react";
import {
  AdminDoctorApplicationsContainer,
  AdminDoctorApplicationsSkeleton,
} from "@/features/admin";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "درخواست‌های عضویت پزشکان | مدیریت پزشک‌یاب",
  description: "بررسی و مدیریت درخواست‌های عضویت پزشکان جدید",
};

export default function AdminDoctorApplicationsPage() {
  return (
    <Suspense fallback={<AdminDoctorApplicationsSkeleton />}>
      <AdminDoctorApplicationsContainer />
    </Suspense>
  );
}
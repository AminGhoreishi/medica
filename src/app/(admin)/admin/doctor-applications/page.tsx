import { Suspense } from "react";
import { AdminDoctorApplicationsContainer } from "@/features/admin";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "درخواست‌های عضویت پزشکان | مدیریت پزشک‌یاب",
  description: "بررسی و مدیریت درخواست‌های عضویت پزشکان جدید",
};

export default function AdminDoctorApplicationsPage() {
  return (
    <Suspense
      fallback={
        <div className="flex flex-col gap-4 animate-pulse">
          <div className="h-28 rounded-2xl bg-white border border-slate-100" />
          <div className="h-10 rounded-xl bg-white border border-slate-100" />
          <div className="h-44 rounded-2xl bg-white border border-slate-100" />
        </div>
      }
    >
      <AdminDoctorApplicationsContainer />
    </Suspense>
  );
}

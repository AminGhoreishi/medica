import { Suspense } from "react";
import {
  DoctorDashboardProfileBanner,
  DoctorDashboardFinancialStats,
  DoctorAppointmentsSection,
} from "@/features/doctor-dashboard";
import type { Metadata } from "next";
import type { DoctorDashboardPageSearchParams } from "@/types";

export const metadata: Metadata = {
  title: "پنل مدیریت پزشک | پزشک‌یاب",
  description: "داشبورد مدیریت نوبت‌ها و اطلاعات پزشک",
};

export default function DoctorDashboardPage({
  searchParams,
}: {
  searchParams: Promise<DoctorDashboardPageSearchParams>;
}) {
  return (
    <div className="flex flex-col gap-6">
      <DoctorDashboardProfileBanner />
      <DoctorDashboardFinancialStats />
      <Suspense
        fallback={
          <div className="h-64 animate-pulse rounded-2xl bg-slate-50 border border-slate-100" />
        }
      >
        <DoctorAppointmentsSection searchParams={searchParams} />
      </Suspense>
    </div>
  );
}

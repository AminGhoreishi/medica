import {
  DoctorDashboardProfileBanner,
  DoctorDashboardFinancialStats,
} from "@/features/doctor-dashboard";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "پنل مدیریت پزشک | پزشک‌یاب",
  description: "داشبورد مدیریت نوبت‌ها و اطلاعات پزشک",
};

export default function DoctorDashboardPage() {
  return (
    <div className="flex flex-col gap-6">
      <DoctorDashboardProfileBanner />
      <DoctorDashboardFinancialStats />
    </div>
  );
}

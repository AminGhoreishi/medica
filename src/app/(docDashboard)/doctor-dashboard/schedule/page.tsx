import { Suspense } from "react";
import {
  DoctorDashboardScheduleContainer,
  DoctorDashboardScheduleSkeleton,
} from "@/features/doctor-dashboard";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "برنامه کاری و زمان‌بندی | پنل مدیریت پزشک",
  description: "مدیریت ساعات حضور، روزهای کاری و اسلات‌های نوبت‌دهی پزشک",
};

export default function DoctorDashboardSchedulePage() {
  return (
    <Suspense fallback={<DoctorDashboardScheduleSkeleton />}>
      <DoctorDashboardScheduleContainer />
    </Suspense>
  );
}

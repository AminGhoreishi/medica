import { Suspense } from "react";
import type { Metadata } from "next";
import { UserDashboardContainer, UserDashboardSkeleton } from "@/features/dashboard";

export const metadata: Metadata = {
  title: "پیشخوان کاربری | پزشک‌یاب",
  description: "مدیریت نوبت‌ها، سوابق مراجعات و دسترسی به پزشکان متخصص در سامانه پزشک‌یاب",
};

export default function DashboardPage() {
  return (
    <Suspense fallback={<UserDashboardSkeleton />}>
      <UserDashboardContainer />
    </Suspense>
  );
}

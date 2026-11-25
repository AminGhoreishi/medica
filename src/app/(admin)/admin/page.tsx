import { Suspense } from "react";
import { AdminOverviewContainer, AdminOverviewSkeleton } from "@/features/admin";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "پیشخوان مدیریت | پزشک‌یاب",
  description: "داشبورد و پیشخوان مدیریت سیستم پزشک‌یاب",
};

export default function AdminOverviewPage() {
  return (
    <Suspense fallback={<AdminOverviewSkeleton />}>
      <AdminOverviewContainer />
    </Suspense>
  );
}

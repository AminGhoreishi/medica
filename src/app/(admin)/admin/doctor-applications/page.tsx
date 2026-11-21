import { Suspense } from "react";
import { connection } from "next/server";
import {
  AdminDoctorApplicationsContainer,
  getAdminDoctorApplications,
} from "@/features/admin";
import type { Metadata } from "next";
import type {
  AdminDoctorApplicationsFilterStatus,
  AdminDoctorApplicationsPageProps,
} from "@/types";

export const metadata: Metadata = {
  title: "درخواست‌های عضویت پزشکان | مدیریت پزشک‌یاب",
  description: "بررسی و مدیریت درخواست‌های عضویت پزشکان جدید",
};

const AdminDoctorApplicationsContent = async ({
  searchParams,
}: AdminDoctorApplicationsPageProps) => {
  await connection();
  const resolvedParams = await searchParams;

  const rawStatus = resolvedParams.status;
  const activeFilter: AdminDoctorApplicationsFilterStatus =
    rawStatus === "pending" || rawStatus === "approved" || rawStatus === "rejected"
      ? rawStatus
      : "all";

  const page = parseInt(resolvedParams.page ?? "1", 10) || 1;
  const data = await getAdminDoctorApplications(activeFilter, page, 10);

  return (
    <AdminDoctorApplicationsContainer
      data={data}
      activeFilter={activeFilter}
    />
  );
};

export default function AdminDoctorApplicationsPage(
  props: AdminDoctorApplicationsPageProps
) {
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
      <AdminDoctorApplicationsContent {...props} />
    </Suspense>
  );
}
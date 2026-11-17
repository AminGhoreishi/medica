"use client";

import { LuInbox, LuStethoscope } from "react-icons/lu";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
} from "@/components/ui";
import { AdminDoctorApplicationsFilterTabs } from "./AdminDoctorApplicationsFilterTabs";
import { AdminDoctorApplicationCard } from "./AdminDoctorApplicationCard";
import { AdminDoctorApplicationsPagination } from "./AdminDoctorApplicationsPagination";
import { useAdminDoctorApplications } from "../../hooks";
import { cn } from "@/lib/utils";
import type { AdminDoctorApplicationsContainerProps } from "@/types";

export const AdminDoctorApplicationsContainer = ({
  className,
}: AdminDoctorApplicationsContainerProps) => {
  const { data, isLoading, error, activeFilter, refresh } =
    useAdminDoctorApplications();

  const items = data?.items ?? [];
  const counts = data?.counts ?? {
    all: 0,
    pending: 0,
    approved: 0,
    rejected: 0,
  };

  return (
    <div className={cn("flex flex-col gap-6", className)} dir="rtl">
      <Card className="border border-slate-100 shadow-xs">
        <CardHeader>
          <div className="flex items-center gap-3">
            <div className="size-10 rounded-xl bg-cyan-50 text-[#0096a6] flex items-center justify-center shrink-0">
              <LuStethoscope className="size-5" />
            </div>
            <div>
              <CardTitle>درخواست‌های عضویت پزشکان</CardTitle>
              <CardDescription>
                بررسی مدارک، احراز هویت شماره نظام پزشکی و تایید یا رد عضویت در سامانه
              </CardDescription>
            </div>
          </div>
        </CardHeader>
      </Card>

      <AdminDoctorApplicationsFilterTabs
        activeFilter={activeFilter}
        counts={counts}
      />

      {isLoading ? (
        <div className="flex flex-col gap-4 animate-pulse">
          <div className="h-36 rounded-2xl bg-white border border-slate-100" />
          <div className="h-36 rounded-2xl bg-white border border-slate-100" />
          <div className="h-36 rounded-2xl bg-white border border-slate-100" />
        </div>
      ) : error ? (
        <Card className="border border-rose-100 bg-rose-50/50 p-6 text-center">
          <p className="text-sm font-medium text-rose-600">{error}</p>
        </Card>
      ) : items.length === 0 ? (
        <Card className="border border-slate-100 shadow-xs py-12 text-center">
          <CardContent className="flex flex-col items-center justify-center gap-3">
            <div className="size-12 rounded-2xl bg-slate-50 text-slate-400 flex items-center justify-center">
              <LuInbox className="size-6" />
            </div>
            <p className="text-sm font-semibold text-slate-700">
              هیچ درخواستی در این بخش یافت نشد.
            </p>
            <p className="text-xs text-slate-400">
              درخواست‌های ارسال‌شده توسط پزشکان در این بخش لیست خواهند شد.
            </p>
          </CardContent>
        </Card>
      ) : (
        <div className="flex flex-col gap-4">
          {items.map((application) => (
            <AdminDoctorApplicationCard
              key={application.id}
              application={application}
              onActionSuccess={refresh}
            />
          ))}

          {data?.pagination && (
            <AdminDoctorApplicationsPagination
              pagination={data.pagination}
              activeFilter={activeFilter}
            />
          )}
        </div>
      )}
    </div>
  );
};

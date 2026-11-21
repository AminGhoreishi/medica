"use client";

import { LuInbox, LuUserCheck } from "react-icons/lu";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
} from "@/components/ui";
import { AdminDoctorsFilterTabs } from "./AdminDoctorsFilterTabs";
import { AdminDoctorCard } from "./AdminDoctorCard";
import { AdminDoctorCardSkeleton } from "./AdminDoctorCardSkeleton";
import { AdminDoctorsPagination } from "./AdminDoctorsPagination";
import { useAdminDoctors } from "../../hooks";
import { cn } from "@/lib/utils";
import type { AdminDoctorsContainerProps } from "@/types";

export const AdminDoctorsContainer = ({
  className,
}: AdminDoctorsContainerProps) => {
  const { data, isLoading, error, activeFilter, refresh } = useAdminDoctors();

  const items = data?.items ?? [];
  const counts = data?.counts ?? {
    all: 0,
    verified: 0,
    unverified: 0,
  };

  return (
    <div className={cn("flex flex-col gap-6", className)} dir="rtl">
      <Card className="border border-slate-100 shadow-xs">
        <CardHeader>
          <div className="flex items-center gap-3">
            <div className="size-10 rounded-xl bg-cyan-50 text-[#0096a6] flex items-center justify-center shrink-0">
              <LuUserCheck className="size-5" />
            </div>
            <div>
              <CardTitle>مدیریت پزشکان سامانه</CardTitle>
              <CardDescription>
                مدیریت پزشکان فعال، نظارت بر وضعیت، بررسی پروفایل و تعلیق یا فعال‌سازی
              </CardDescription>
            </div>
          </div>
        </CardHeader>
      </Card>

      <AdminDoctorsFilterTabs
        activeFilter={activeFilter}
        counts={counts}
      />

      {isLoading ? (
        <div className="flex flex-col gap-4">
          <AdminDoctorCardSkeleton />
          <AdminDoctorCardSkeleton />
          <AdminDoctorCardSkeleton />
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
              هیچ پزشکی در این بخش یافت نشد.
            </p>
            <p className="text-xs text-slate-400">
              پزشکان ثبت‌نام و تأییدشده در این بخش لیست خواهند شد.
            </p>
          </CardContent>
        </Card>
      ) : (
        <div className="flex flex-col gap-4">
          {items.map((doctor) => (
            <AdminDoctorCard
              key={doctor.id}
              doctor={doctor}
              onActionSuccess={refresh}
            />
          ))}

          {data?.pagination && (
            <AdminDoctorsPagination
              pagination={data.pagination}
              activeFilter={activeFilter}
            />
          )}
        </div>
      )}
    </div>
  );
};

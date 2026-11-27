"use client";

import { LuCalendarCheck, LuInbox } from "react-icons/lu";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
} from "@/components/ui";
import { AdminAppointmentsFilterTabs } from "../filters";
import {
  AdminAppointmentCard,
  AdminAppointmentCardSkeleton,
} from "../card";
import { AdminAppointmentsPagination } from "../pagination";
import { useAdminAppointments } from "../../../hooks";
import { cn } from "@/lib/utils";
import type { AdminAppointmentsContainerProps } from "@/types";

export const AdminAppointmentsContainer = ({
  className,
}: AdminAppointmentsContainerProps) => {
  const { data, isLoading, error, activeFilter, refresh } =
    useAdminAppointments();

  const items = data?.items ?? [];
  const counts = data?.counts ?? {
    all: 0,
    pending: 0,
    confirmed: 0,
    completed: 0,
    cancelled: 0,
  };

  return (
    <div className={cn("flex flex-col gap-6", className)} dir="rtl">
      <Card className="border border-slate-100 shadow-xs">
        <CardHeader>
          <div className="flex items-center gap-3">
            <div className="size-10 rounded-xl bg-cyan-50 text-[#0096a6] flex items-center justify-center shrink-0">
              <LuCalendarCheck className="size-5" />
            </div>
            <div>
              <CardTitle>مدیریت نوبت‌های سامانه</CardTitle>
              <CardDescription>
                نظارت بر نوبت‌های رزروشده، پیگیری وضعیت و مدیریت تایید یا لغو نوبت‌ها
              </CardDescription>
            </div>
          </div>
        </CardHeader>
      </Card>

      <AdminAppointmentsFilterTabs activeFilter={activeFilter} counts={counts} />

      {isLoading ? (
        <div className="flex flex-col gap-4">
          <AdminAppointmentCardSkeleton />
          <AdminAppointmentCardSkeleton />
          <AdminAppointmentCardSkeleton />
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
              هیچ نوبتی در این بخش یافت نشد.
            </p>
            <p className="text-xs text-slate-400">
              نوبت‌های ثبت‌شده توسط بیماران در این بخش نمایش داده می‌شوند.
            </p>
          </CardContent>
        </Card>
      ) : (
        <div className="flex flex-col gap-4">
          {items.map((appointment) => (
            <AdminAppointmentCard
              key={appointment.id}
              appointment={appointment}
              onActionSuccess={refresh}
            />
          ))}

          {data?.pagination ? (
            <AdminAppointmentsPagination
              pagination={data.pagination}
              activeFilter={activeFilter}
            />
          ) : null}
        </div>
      )}
    </div>
  );
};

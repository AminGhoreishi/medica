import Link from "next/link";
import { LuCalendarDays, LuArrowLeft } from "react-icons/lu";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui";
import { cn } from "@/lib/utils";
import { toPersianDigits } from "@/utils";
import type { AdminOverviewRecentAppointmentsProps, AppointmentStatus } from "@/types";

const APPOINTMENT_STATUS_META: Record<
  AppointmentStatus,
  { label: string; badgeClass: string }
> = {
  pending: {
    label: "در انتظار تایید",
    badgeClass: "bg-amber-50 text-amber-700 border-amber-200",
  },
  confirmed: {
    label: "تایید شده",
    badgeClass: "bg-emerald-50 text-emerald-700 border-emerald-200",
  },
  completed: {
    label: "انجام شده",
    badgeClass: "bg-blue-50 text-blue-700 border-blue-200",
  },
  cancelled: {
    label: "لغو شده",
    badgeClass: "bg-rose-50 text-rose-700 border-rose-200",
  },
  "cancel-request": {
    label: "درخواست لغو",
    badgeClass: "bg-orange-50 text-orange-700 border-orange-200",
  },
  "no-show": {
    label: "عدم حضور",
    badgeClass: "bg-slate-100 text-slate-600 border-slate-200",
  },
};

export const AdminOverviewRecentAppointments = ({
  appointments,
  className,
}: AdminOverviewRecentAppointmentsProps) => {
  return (
    <Card className={cn("border border-slate-100 shadow-xs bg-white", className)}>
      <CardHeader className="flex flex-row items-center justify-between gap-3 pb-4 border-b border-slate-100">
        <div>
          <CardTitle className="text-base font-bold text-slate-800 flex items-center gap-2">
            <LuCalendarDays className="size-4 text-indigo-600" />
            <span>آخرین نوبت‌های ثبت‌شده</span>
          </CardTitle>
          <CardDescription className="text-xs mt-1">
            وضعیت جدیدترین نوبت‌های رزروشده در سامانه
          </CardDescription>
        </div>
        <Link
          href="/admin/appointments"
          className="inline-flex items-center gap-1 text-xs font-semibold text-indigo-600 hover:text-indigo-700 shrink-0"
        >
          <span>مدیریت نوبت‌ها</span>
          <LuArrowLeft className="size-3.5" />
        </Link>
      </CardHeader>

      <CardContent className="pt-4">
        {appointments.length === 0 ? (
          <p className="text-xs text-slate-500 text-center py-8">
            نوبتی برای نمایش وجود ندارد.
          </p>
        ) : (
          <div className="divide-y divide-slate-100">
            {appointments.map((item) => {
              const statusMeta = APPOINTMENT_STATUS_META[item.status];
              return (
                <div
                  key={item.id}
                  className="py-3 first:pt-0 last:pb-0 flex items-center justify-between gap-3"
                >
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-slate-800 truncate">
                      {item.patientName} ← {item.doctorName}
                    </p>
                    <p className="text-xs text-slate-500 mt-0.5 truncate">
                      {toPersianDigits(item.jalaliDate)} ساعت {toPersianDigits(item.timeSlot)} · کد {toPersianDigits(item.trackingCode)}
                    </p>
                  </div>
                  <span
                    className={cn(
                      "px-2.5 py-1 rounded-full text-[11px] font-semibold border shrink-0",
                      statusMeta.badgeClass
                    )}
                  >
                    {statusMeta.label}
                  </span>
                </div>
              );
            })}
          </div>
        )}
      </CardContent>
    </Card>
  );
};

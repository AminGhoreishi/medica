import Link from "next/link";
import {
  LuUsers,
  LuStethoscope,
  LuCalendarCheck,
  LuFileClock,
  LuArrowLeft,
} from "react-icons/lu";
import { cn } from "@/lib/utils";
import { toPersianDigits } from "@/utils";
import type { AdminOverviewStatsGridProps } from "@/types";

export const AdminOverviewStatsGrid = ({
  counts,
  className,
}: AdminOverviewStatsGridProps) => {
  const stats = [
    {
      id: "users",
      label: "کل کاربران سامانه",
      value: toPersianDigits(counts.usersCount),
      subtext: "حساب‌های ثبت‌شده",
      href: "/admin/users",
      icon: LuUsers,
      iconClass: "bg-blue-50 text-blue-600 border-blue-100",
    },
    {
      id: "doctors",
      label: "پزشکان فعال",
      value: toPersianDigits(counts.doctorsCount),
      subtext: `${toPersianDigits(counts.verifiedDoctorsCount)} پزشک تاییدشده`,
      href: "/admin/doctors",
      icon: LuStethoscope,
      iconClass: "bg-emerald-50 text-emerald-600 border-emerald-100",
    },
    {
      id: "appointments",
      label: "کل نوبت‌های ثبت‌شده",
      value: toPersianDigits(counts.appointmentsCount),
      subtext: `${toPersianDigits(counts.confirmedAppointmentsCount)} تاییدشده · ${toPersianDigits(counts.pendingAppointmentsCount)} در انتظار`,
      href: "/admin/appointments",
      icon: LuCalendarCheck,
      iconClass: "bg-indigo-50 text-indigo-600 border-indigo-100",
    },
    {
      id: "applications",
      label: "درخواست‌های در انتظار",
      value: toPersianDigits(counts.pendingDoctorApplicationsCount),
      subtext: "درخواست عضویت پزشکان",
      href: "/admin/doctor-applications?status=pending",
      icon: LuFileClock,
      iconClass:
        counts.pendingDoctorApplicationsCount > 0
          ? "bg-amber-50 text-amber-600 border-amber-100"
          : "bg-slate-50 text-slate-500 border-slate-100",
    },
  ];

  return (
    <div className={cn("grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4", className)}>
      {stats.map((item) => {
        const Icon = item.icon;
        return (
          <Link
            key={item.id}
            href={item.href}
            className="group bg-white rounded-2xl p-5 border border-slate-100 shadow-xs hover:border-indigo-200 hover:shadow-sm transition-all flex flex-col justify-between gap-4"
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-xs font-medium text-slate-500">{item.label}</p>
                <p className="text-2xl font-extrabold text-slate-800 mt-1.5">
                  {item.value}
                </p>
              </div>
              <div
                className={cn(
                  "size-11 rounded-xl border flex items-center justify-center shrink-0",
                  item.iconClass
                )}
              >
                <Icon className="size-5" />
              </div>
            </div>

            <div className="flex items-center justify-between pt-3 border-t border-slate-100 text-[11px]">
              <span className="text-slate-500 font-medium">{item.subtext}</span>
              <LuArrowLeft className="size-3.5 text-slate-400 group-hover:text-indigo-600 group-hover:-translate-x-0.5 transition-all" />
            </div>
          </Link>
        );
      })}
    </div>
  );
};

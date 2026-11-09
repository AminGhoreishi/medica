import { LuCalendarDays, LuCheckCheck, LuClock, LuUserX } from "react-icons/lu";
import { toPersianDigits } from "@/utils";
import type { DoctorAppointmentsStatsBarProps, DoctorAppointmentDailyStats } from "@/types";

const DEFAULT_STATS: DoctorAppointmentDailyStats = {
  totalToday: 12,
  completedToday: 5,
  pendingToday: 5,
  cancelledToday: 2,
};

export const DoctorAppointmentsStatsBar = ({
  stats = DEFAULT_STATS,
  className,
}: DoctorAppointmentsStatsBarProps) => {
  const statItems = [
    {
      id: "total",
      label: "کل نوبت‌های امروز",
      value: stats.totalToday,
      icon: LuCalendarDays,
      bgClass: "bg-blue-50 text-blue-600 border-blue-100",
    },
    {
      id: "completed",
      label: "ویزیت‌شده‌ها",
      value: stats.completedToday,
      icon: LuCheckCheck,
      bgClass: "bg-emerald-50 text-emerald-600 border-emerald-100",
    },
    {
      id: "pending",
      label: "در انتظار ویزیت",
      value: stats.pendingToday,
      icon: LuClock,
      bgClass: "bg-amber-50 text-amber-600 border-amber-100",
    },
    {
      id: "cancelled",
      label: "لغو شده / غایب",
      value: stats.cancelledToday,
      icon: LuUserX,
      bgClass: "bg-rose-50 text-rose-600 border-rose-100",
    },
  ];

  return (
    <div
      className={`grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 ${className ?? ""}`}
      dir="rtl"
    >
      {statItems.map((item) => {
        const IconComponent = item.icon;
        return (
          <div
            key={item.id}
            className="flex items-center gap-3.5 p-3.5 sm:p-4 rounded-2xl bg-white border border-slate-100 shadow-2xs"
          >
            <div
              className={`w-10 h-10 sm:w-11 sm:h-11 rounded-xl flex items-center justify-center border shrink-0 ${item.bgClass}`}
            >
              <IconComponent className="w-5 h-5" />
            </div>
            <div className="flex flex-col min-w-0">
              <span className="text-base sm:text-xl font-bold text-slate-800">
                {toPersianDigits(item.value)}
              </span>
              <span className="text-xs text-slate-500 font-medium truncate">
                {item.label}
              </span>
            </div>
          </div>
        );
      })}
    </div>
  );
};


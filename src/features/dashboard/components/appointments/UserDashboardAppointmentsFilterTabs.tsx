"use client";

import { toPersianDigits } from "@/utils";
import type {
  UserDashboardAppointmentsFilter,
  UserDashboardAppointmentsFilterTabsProps,
} from "@/types";

const FILTER_TABS: readonly {
  id: UserDashboardAppointmentsFilter;
  label: string;
}[] = [
  { id: "all", label: "همه نوبت‌ها" },
  { id: "confirmed", label: "پیش‌رو و فعال" },
  { id: "completed", label: "انجام‌شده" },
  { id: "cancelled", label: "لغو شده" },
];

export const UserDashboardAppointmentsFilterTabs = ({
  activeFilter,
  onFilterChange,
  counts,
  className,
}: UserDashboardAppointmentsFilterTabsProps) => {
  return (
    <div
      className={`flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none ${
        className ?? ""
      }`}
      dir="rtl"
    >
      {FILTER_TABS.map((tab) => {
        const isActive = activeFilter === tab.id;
        const count = counts[tab.id] ?? 0;

        return (
          <button
            key={tab.id}
            type="button"
            onClick={() => onFilterChange(tab.id)}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition-all shrink-0 cursor-pointer ${
              isActive
                ? "bg-[#0096a6] text-white shadow-xs"
                : "bg-white text-slate-600 hover:bg-slate-50 border border-slate-100"
            }`}
          >
            <span>{tab.label}</span>
            <span
              className={`inline-flex items-center justify-center min-w-5 h-5 px-1.5 rounded-full text-[11px] font-bold font-dana ss02 ${
                isActive
                  ? "bg-white/20 text-white"
                  : "bg-slate-100 text-slate-600"
              }`}
            >
              {toPersianDigits(count)}
            </span>
          </button>
        );
      })}
    </div>
  );
};

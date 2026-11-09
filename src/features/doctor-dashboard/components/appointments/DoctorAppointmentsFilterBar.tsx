"use client";

import { useCallback, useState } from "react";
import { useRouter, usePathname, useSearchParams } from "next/navigation";
import { LuSearch } from "react-icons/lu";
import type { DoctorAppointmentsFilterBarProps } from "@/types";

const TIME_RANGE_OPTIONS = [
  { id: "all", label: "همه نوبت‌ها" },
  { id: "today", label: "نوبت‌های امروز" },
  { id: "week", label: "این هفته" },
] as const;

export const DoctorAppointmentsFilterBar = ({
  tabs,
  activeStatus,
  searchQuery,
  className,
}: DoctorAppointmentsFilterBarProps) => {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [localSearch, setLocalSearch] = useState(searchQuery);
  const currentTimeRange = searchParams.get("timeRange") || "all";

  const createQueryString = useCallback(
    (updates: Record<string, string | undefined>) => {
      const params = new URLSearchParams(searchParams.toString());
      Object.entries(updates).forEach(([key, value]) => {
        if (value) {
          params.set(key, value);
        } else {
          params.delete(key);
        }
      });
      return params.toString();
    },
    [searchParams]
  );

  const handleStatusChange = (statusId: string) => {
    const qs = createQueryString({
      status: statusId === "all" ? undefined : statusId,
      page: undefined,
    });
    router.push(`${pathname}${qs ? `?${qs}` : ""}`, { scroll: false });
  };

  const handleTimeRangeChange = (range: string) => {
    const qs = createQueryString({
      timeRange: range === "all" ? undefined : range,
      page: undefined,
    });
    router.push(`${pathname}${qs ? `?${qs}` : ""}`, { scroll: false });
  };

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const qs = createQueryString({
      search: localSearch || undefined,
      page: undefined,
    });
    router.push(`${pathname}${qs ? `?${qs}` : ""}`, { scroll: false });
  };

  return (
    <div className={`flex flex-col gap-3.5 ${className ?? ""}`} dir="rtl">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-1.5 p-1 rounded-2xl bg-slate-100/90 border border-slate-200/60 self-start">
          {TIME_RANGE_OPTIONS.map((opt) => (
            <button
              key={opt.id}
              type="button"
              onClick={() => handleTimeRangeChange(opt.id)}
              className={`px-3 sm:px-4 py-1.5 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                currentTimeRange === opt.id
                  ? "bg-white text-blue-600 shadow-2xs"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>

        <form onSubmit={handleSearchSubmit} className="relative min-w-0 w-full sm:w-72">
          <LuSearch className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
          <input
            type="text"
            value={localSearch}
            onChange={(e) => setLocalSearch(e.target.value)}
            placeholder="جستجوی نام بیمار، کد ملی، پیگیری..."
            className="w-full rounded-xl border border-slate-200 bg-white py-2 pe-10 ps-4 text-xs text-slate-700 placeholder:text-slate-400 outline-none transition-colors focus:border-blue-300 focus:ring-2 focus:ring-blue-100"
          />
        </form>
      </div>

      <div className="flex items-center gap-2 overflow-x-auto pb-1 sm:pb-0 scrollbar-hide">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => handleStatusChange(tab.id)}
            className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors cursor-pointer shrink-0 ${
              activeStatus === tab.id
                ? "bg-blue-600 text-white shadow-sm"
                : "bg-white text-slate-600 border border-slate-200 hover:bg-slate-50"
            }`}
          >
            {tab.label}
            <span
              className={`inline-flex items-center justify-center min-w-[20px] h-5 rounded-full px-1.5 text-[10px] font-bold ${
                activeStatus === tab.id ? "bg-white/25 text-white" : "bg-slate-100 text-slate-500"
              }`}
            >
              {tab.count}
            </span>
          </button>
        ))}
      </div>
    </div>
  );
};

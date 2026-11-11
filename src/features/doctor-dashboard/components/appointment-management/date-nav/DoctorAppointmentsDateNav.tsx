"use client";

import { useCallback } from "react";
import { useRouter, usePathname, useSearchParams } from "next/navigation";
import { LuChevronRight, LuChevronLeft, LuCalendar } from "react-icons/lu";
import { getAdjacentJalaaliDate } from "@/utils";
import type { DoctorAppointmentsDateNavProps } from "@/types";

export const DoctorAppointmentsDateNav = ({
  currentDateStr,
  currentDateText,
  className,
}: DoctorAppointmentsDateNavProps) => {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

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

  const handlePreviousDay = () => {
    const prevDate = getAdjacentJalaaliDate(currentDateStr, -1);
    const qs = createQueryString({ date: prevDate, page: undefined });
    router.push(`${pathname}?${qs}`, { scroll: false });
  };

  const handleNextDay = () => {
    const nextDate = getAdjacentJalaaliDate(currentDateStr, 1);
    const qs = createQueryString({ date: nextDate, page: undefined });
    router.push(`${pathname}?${qs}`, { scroll: false });
  };

  const handleToday = () => {
    const qs = createQueryString({ date: undefined, page: undefined });
    router.push(`${pathname}${qs ? `?${qs}` : ""}`, { scroll: false });
  };

  return (
    <div
      className={`flex flex-wrap items-center justify-between gap-3 p-2.5 sm:p-3 rounded-2xl bg-white border border-slate-100 shadow-2xs ${
        className ?? ""
      }`}
      dir="rtl"
    >
      <div className="flex items-center gap-1.5 sm:gap-2">
        <button
          type="button"
          onClick={handlePreviousDay}
          className="p-2 rounded-xl border border-slate-200 text-slate-600 hover:bg-slate-50 transition-colors cursor-pointer"
          title="روز قبل"
        >
          <LuChevronRight className="w-4 h-4" />
        </button>

        <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-slate-50 border border-slate-100 text-xs sm:text-sm font-bold text-slate-800">
          <LuCalendar className="w-4 h-4 text-blue-600" />
          <span>{currentDateText}</span>
        </div>

        <button
          type="button"
          onClick={handleNextDay}
          className="p-2 rounded-xl border border-slate-200 text-slate-600 hover:bg-slate-50 transition-colors cursor-pointer"
          title="روز بعد"
        >
          <LuChevronLeft className="w-4 h-4" />
        </button>
      </div>

      <button
        type="button"
        onClick={handleToday}
        className="px-3.5 py-1.5 rounded-xl text-xs font-semibold text-blue-600 bg-blue-50 hover:bg-blue-100 transition-colors cursor-pointer"
      >
        برو به امروز
      </button>
    </div>
  );
};

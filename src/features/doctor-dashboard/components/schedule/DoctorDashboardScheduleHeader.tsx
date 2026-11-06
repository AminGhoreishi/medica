"use client";

import { LuCheck, LuClock } from "react-icons/lu";
import type { DoctorDashboardScheduleHeaderProps } from "@/types";

export const DoctorDashboardScheduleHeader = ({
  isSaving,
  isSaved,
  onSave,
  className,
}: DoctorDashboardScheduleHeaderProps) => {
  return (
    <div
      className={`flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-5 sm:p-6 bg-white rounded-2xl border border-slate-100 shadow-xs ${
        className ?? ""
      }`}
    >
      <div className="flex items-center gap-3">
        <div className="flex items-center justify-center w-11 h-11 rounded-xl bg-blue-50 text-blue-600 shrink-0">
          <LuClock className="w-6 h-6" />
        </div>
        <div>
          <h1 className="text-lg sm:text-xl font-bold text-slate-800">
            برنامه کاری و زمان‌بندی نوبت‌ها
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
            روزهای حضور، ساعت‌های کاری و مدت زمان هر ویزیت را مشخص کنید.
          </p>
        </div>
      </div>

      <button
        type="button"
        onClick={onSave}
        disabled={isSaving}
        className={`inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all shadow-xs cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed ${
          isSaved
            ? "bg-emerald-600 text-white hover:bg-emerald-700"
            : "bg-blue-600 text-white hover:bg-blue-700 active:bg-blue-800"
        }`}
      >
        {isSaved ? (
          <>
            <LuCheck className="w-4 h-4" />
            <span>تغییرات ذخیره شد</span>
          </>
        ) : isSaving ? (
          <span>در حال ذخیره...</span>
        ) : (
          <span>ذخیره تغییرات</span>
        )}
      </button>
    </div>
  );
};

"use client";

import { LuClock, LuUsers } from "react-icons/lu";
import {
  VISIT_DURATION_OPTIONS,
  MAX_PATIENTS_OPTIONS,
} from "../../constants/doctor-dashboard-schedule.constants";
import type { DoctorDashboardScheduleGeneralSettingsProps } from "@/types";

export const DoctorDashboardScheduleGeneralSettings = ({
  settings,
  onChangeDuration,
  onChangeMaxPatients,
  className,
}: DoctorDashboardScheduleGeneralSettingsProps) => {
  return (
    <div
      className={`grid grid-cols-1 md:grid-cols-2 gap-4 p-5 sm:p-6 bg-white rounded-2xl border border-slate-100 shadow-xs ${
        className ?? ""
      }`}
    >
      <div className="flex flex-col gap-3">
        <div className="flex items-center gap-2 text-slate-800">
          <LuClock className="w-5 h-5 text-blue-600 shrink-0" />
          <span className="text-sm font-bold">مدت زمان هر ویزیت</span>
        </div>
        <p className="text-xs text-slate-500">هر بازه زمانی نوبت‌دهی معادل این مدت خواهد بود.</p>
        <div className="flex flex-wrap gap-2 pt-1">
          {VISIT_DURATION_OPTIONS.map((opt) => {
            const isSelected = settings.visitDurationMinutes === opt.value;
            return (
              <button
                key={opt.value}
                type="button"
                onClick={() => onChangeDuration(opt.value)}
                className={`px-3.5 py-2 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                  isSelected
                    ? "bg-blue-600 text-white shadow-xs"
                    : "bg-slate-50 text-slate-700 hover:bg-slate-100 border border-slate-200/60"
                }`}
              >
                {opt.label}
              </button>
            );
          })}
        </div>
      </div>

      <div className="flex flex-col gap-3 md:border-r md:border-slate-100 md:pr-6">
        <div className="flex items-center gap-2 text-slate-800">
          <LuUsers className="w-5 h-5 text-blue-600 shrink-0" />
          <span className="text-sm font-bold">ظرفیت هر بازه زمانی</span>
        </div>
        <p className="text-xs text-slate-500">
          تعداد بیمارانی که می‌توانند یک اسلات زمانی مشابه را رزرو کنند.
        </p>
        <div className="flex flex-wrap gap-2 pt-1">
          {MAX_PATIENTS_OPTIONS.map((opt) => {
            const isSelected = settings.maxPatientsPerSlot === opt.value;
            return (
              <button
                key={opt.value}
                type="button"
                onClick={() => onChangeMaxPatients(opt.value)}
                className={`px-3.5 py-2 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                  isSelected
                    ? "bg-blue-600 text-white shadow-xs"
                    : "bg-slate-50 text-slate-700 hover:bg-slate-100 border border-slate-200/60"
                }`}
              >
                {opt.label}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};

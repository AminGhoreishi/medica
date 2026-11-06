"use client";

import type { DoctorDashboardScheduleDayRowProps } from "@/types";

export const DoctorDashboardScheduleDayRow = ({
  day,
  onToggleActive,
  onUpdateShift,
  className,
}: DoctorDashboardScheduleDayRowProps) => {
  return (
    <div
      className={`flex flex-col lg:flex-row lg:items-center justify-between gap-4 p-4 rounded-xl border transition-colors ${
        day.isActive ? "border-slate-200/90 bg-white" : "border-slate-100 bg-slate-50/60 opacity-70"
      } ${className ?? ""}`}
    >
      <div className="flex items-center justify-between lg:justify-start gap-4 sm:w-48">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => onToggleActive(day.id)}
            aria-label={`تغییر وضعیت روز ${day.dayName}`}
            className={`w-11 h-6 flex items-center rounded-full p-1 cursor-pointer transition-colors duration-200 ease-in-out ${
              day.isActive ? "bg-blue-600 justify-end" : "bg-slate-300 justify-start"
            }`}
          >
            <span className="w-4 h-4 rounded-full bg-white shadow-xs" />
          </button>
          <span className="text-sm font-bold text-slate-800">{day.dayName}</span>
        </div>

        <span
          className={`text-xs px-2.5 py-0.5 rounded-full font-semibold ${
            day.isActive ? "bg-emerald-50 text-emerald-600" : "bg-slate-200 text-slate-500"
          }`}
        >
          {day.isActive ? "فعال" : "تعطیل"}
        </span>
      </div>

      {day.isActive ? (
        <div className="flex flex-wrap items-center gap-3 flex-1 lg:justify-end">
          {day.shifts.map((shift, index) => (
            <div
              key={index}
              className="flex items-center gap-2 bg-slate-50 border border-slate-200/80 rounded-xl px-3 py-1.5 text-xs text-slate-700"
            >
              <span className="text-slate-400 font-medium">از:</span>
              <input
                type="text"
                value={shift.startTime}
                onChange={(event) => onUpdateShift(day.id, index, "startTime", event.target.value)}
                className="w-16 bg-white border border-slate-200 rounded-lg px-2 py-1 text-center font-bold text-slate-800 text-xs focus:outline-none focus:border-blue-500"
                placeholder="۰۹:۰۰"
              />
              <span className="text-slate-400 font-medium">تا:</span>
              <input
                type="text"
                value={shift.endTime}
                onChange={(event) => onUpdateShift(day.id, index, "endTime", event.target.value)}
                className="w-16 bg-white border border-slate-200 rounded-lg px-2 py-1 text-center font-bold text-slate-800 text-xs focus:outline-none focus:border-blue-500"
                placeholder="۱۳:۰۰"
              />
            </div>
          ))}
        </div>
      ) : (
        <span className="text-xs text-slate-400 lg:text-left">
          در این روز نوبتی برای بیماران ارائه نمی‌شود.
        </span>
      )}
    </div>
  );
};

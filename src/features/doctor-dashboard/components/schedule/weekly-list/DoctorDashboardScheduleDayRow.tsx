"use client";

import { LuPlus, LuTrash2 } from "react-icons/lu";
import type { DoctorDashboardScheduleDayRowProps } from "@/types";

export const DoctorDashboardScheduleDayRow = ({
  day,
  onToggleActive,
  onUpdateShift,
  onAddShift,
  onRemoveShift,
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
        <div className="flex flex-wrap items-center gap-2.5 flex-1 lg:justify-end">
          {day.shifts.map((shift, index) => (
            <div
              key={index}
              className="flex items-center gap-2 bg-slate-50 border border-slate-200/80 rounded-xl px-2.5 py-1.5 text-xs text-slate-700"
            >
              <span className="text-slate-400 font-medium text-[11px]">از:</span>
              <input
                type="time"
                value={shift.startTime}
                onChange={(event) => onUpdateShift(day.id, index, "startTime", event.target.value)}
                className="bg-white border border-slate-200 rounded-lg px-1.5 py-0.5 text-center font-bold text-slate-800 text-xs focus:outline-none focus:border-blue-500"
              />
              <span className="text-slate-400 font-medium text-[11px]">تا:</span>
              <input
                type="time"
                value={shift.endTime}
                onChange={(event) => onUpdateShift(day.id, index, "endTime", event.target.value)}
                className="bg-white border border-slate-200 rounded-lg px-1.5 py-0.5 text-center font-bold text-slate-800 text-xs focus:outline-none focus:border-blue-500"
              />

              {day.shifts.length > 1 && (
                <button
                  type="button"
                  onClick={() => onRemoveShift(day.id, index)}
                  aria-label="حذف شیفت"
                  className="p-1 rounded-md text-slate-400 hover:text-rose-600 hover:bg-rose-50 transition-colors cursor-pointer"
                >
                  <LuTrash2 className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          ))}

          {day.shifts.length < 3 && (
            <button
              type="button"
              onClick={() => onAddShift(day.id)}
              className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl border border-dashed border-blue-300 bg-blue-50/50 hover:bg-blue-50 text-blue-600 text-xs font-medium transition-colors cursor-pointer"
            >
              <LuPlus className="w-3.5 h-3.5" />
              <span>شیفت جدید</span>
            </button>
          )}
        </div>
      ) : (
        <span className="text-xs text-slate-400 lg:text-left">
          در این روز نوبتی برای بیماران ارائه نمی‌شود.
        </span>
      )}
    </div>
  );
};

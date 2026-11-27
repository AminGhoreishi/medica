"use client";

import { LuCalendarDays } from "react-icons/lu";
import { DoctorDashboardScheduleDayRow } from "./DoctorDashboardScheduleDayRow";
import type { DoctorDashboardWeeklyScheduleListProps } from "@/types";

export const DoctorDashboardWeeklyScheduleList = ({
  days,
  onToggleActive,
  onUpdateShift,
  onAddShift,
  onRemoveShift,
  className,
}: DoctorDashboardWeeklyScheduleListProps) => {
  return (
    <div
      className={`p-5 sm:p-6 bg-white rounded-2xl border border-slate-100 shadow-xs flex flex-col gap-4 ${
        className ?? ""
      }`}
    >
      <div className="flex items-center gap-2 pb-3 border-b border-slate-100">
        <LuCalendarDays className="w-5 h-5 text-blue-600 shrink-0" />
        <h2 className="text-base font-bold text-slate-800">ساعات کاری هفتگی</h2>
      </div>

      <div className="flex flex-col gap-3">
        {days.map((day) => (
          <DoctorDashboardScheduleDayRow
            key={day.id}
            day={day}
            onToggleActive={onToggleActive}
            onUpdateShift={onUpdateShift}
            onAddShift={onAddShift}
            onRemoveShift={onRemoveShift}
          />
        ))}
      </div>
    </div>
  );
};

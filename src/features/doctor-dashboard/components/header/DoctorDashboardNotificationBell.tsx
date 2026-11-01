"use client";

import { LuBell } from "react-icons/lu";
import type { DoctorDashboardNotificationBellProps } from "@/types";

export const DoctorDashboardNotificationBell = ({
  count = 2,
  onClick,
  className,
}: DoctorDashboardNotificationBellProps) => {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`relative flex items-center justify-center w-10 h-10 rounded-xl text-slate-700 hover:text-blue-600 hover:bg-slate-50 transition-colors focus:outline-hidden ${
        className ?? ""
      }`}
      aria-label={`اعلان‌ها: ${count} پیام جدید`}
    >
      <LuBell className="w-5 h-5 text-slate-600" />
      {count > 0 && (
        <span className="absolute top-1 right-1 min-w-4.5 h-4.5 px-1 rounded-full bg-rose-500 text-white text-[11px] font-bold flex items-center justify-center leading-none shadow-xs">
          {count.toLocaleString("fa-IR")}
        </span>
      )}
    </button>
  );
};

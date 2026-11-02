"use client";

import { cn } from "@/lib/utils";
import type { DoctorDashboardAppointmentToggleProps } from "@/types";

export const DoctorDashboardAppointmentToggle = ({
  isAccepting,
  onToggle,
  className,
}: DoctorDashboardAppointmentToggleProps) => {
  return (
    <div
      className={cn(
        "bg-white rounded-2xl p-3 sm:p-4.5 shadow-[0_4px_16px_rgba(0,0,0,0.02)] border border-slate-100/90 flex flex-col gap-2.5 items-center justify-center shrink-0 min-w-34",
        className
      )}
    >
      <span className="text-xs sm:text-[13px] font-bold text-slate-800 whitespace-nowrap">
        وضعیت پذیرش نوبت
      </span>

      <div
        dir="ltr"
        className={cn(
          "px-2.5 py-1 rounded-full flex items-center gap-2 transition-colors duration-200 select-none",
          isAccepting
            ? "bg-emerald-50 text-emerald-700 border border-emerald-100"
            : "bg-slate-100 text-slate-500 border border-slate-200"
        )}
      >
        <span className="text-xs font-bold min-w-7 text-center">
          {isAccepting ? "فعال" : "غیرفعال"}
        </span>

        <button
          type="button"
          role="switch"
          aria-checked={isAccepting}
          onClick={() => onToggle(!isAccepting)}
          className={cn(
            "relative inline-flex h-5.5 w-10 shrink-0 cursor-pointer items-center rounded-full p-0.5 transition-colors duration-200 ease-in-out focus:outline-hidden",
            isAccepting ? "bg-emerald-500" : "bg-slate-300"
          )}
        >
          <span
            className={cn(
              "inline-block h-4.5 w-4.5 transform rounded-full bg-white shadow-xs transition-transform duration-200 ease-in-out",
              isAccepting ? "translate-x-4.5" : "translate-x-0"
            )}
          />
        </button>
      </div>
    </div>
  );
};


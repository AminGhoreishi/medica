"use client";

import { LuChevronLeft, LuCheck, LuX, LuUserX, LuCheckCheck } from "react-icons/lu";
import type { DoctorAppointmentCardActionsProps } from "@/types";

export const DoctorAppointmentCardActions = ({
  appointment,
  onStatusChange,
  onOpenDetail,
  className,
}: DoctorAppointmentCardActionsProps) => {
  const { id, status } = appointment;

  if (status === "cancel-request") {
    return (
      <div className={`flex flex-wrap items-center gap-2 ${className ?? ""}`}>
        <button
          type="button"
          onClick={() => onStatusChange?.(id, "cancelled")}
          className="inline-flex items-center gap-1.5 rounded-full bg-emerald-600 px-3.5 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-emerald-700 active:bg-emerald-800 cursor-pointer"
        >
          تأیید لغو
          <LuCheck className="w-3.5 h-3.5" />
        </button>
        <button
          type="button"
          onClick={() => onStatusChange?.(id, "confirmed")}
          className="inline-flex items-center gap-1.5 rounded-full bg-amber-500 px-3.5 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-amber-600 active:bg-amber-700 cursor-pointer"
        >
          رد لغو
          <LuX className="w-3.5 h-3.5" />
        </button>
        <button
          type="button"
          onClick={() => onOpenDetail?.(appointment)}
          className="inline-flex items-center gap-1 rounded-full border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-600 hover:bg-slate-50 cursor-pointer"
        >
          جزئیات
          <LuChevronLeft className="w-3 h-3" />
        </button>
      </div>
    );
  }

  if (status === "confirmed" || status === "pending") {
    return (
      <div className={`flex flex-wrap items-center gap-2 ${className ?? ""}`}>
        <button
          type="button"
          onClick={() => onStatusChange?.(id, "completed")}
          className="inline-flex items-center gap-1.5 rounded-full bg-emerald-600 px-3.5 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-emerald-700 active:bg-emerald-800 cursor-pointer shadow-2xs"
        >
          ویزیت شد
          <LuCheckCheck className="w-3.5 h-3.5" />
        </button>
        <button
          type="button"
          onClick={() => onStatusChange?.(id, "no-show")}
          className="inline-flex items-center gap-1.5 rounded-full border border-rose-200 bg-rose-50 px-3 py-1.5 text-xs font-medium text-rose-700 hover:bg-rose-100 cursor-pointer"
        >
          عدم حضور
          <LuUserX className="w-3.5 h-3.5" />
        </button>
        <button
          type="button"
          onClick={() => onOpenDetail?.(appointment)}
          className="inline-flex items-center gap-1 rounded-full border border-blue-200 bg-blue-50 px-3 py-1.5 text-xs font-medium text-blue-600 hover:bg-blue-100 cursor-pointer"
        >
          جزئیات
          <LuChevronLeft className="w-3 h-3" />
        </button>
      </div>
    );
  }

  return (
    <button
      type="button"
      onClick={() => onOpenDetail?.(appointment)}
      className={`inline-flex items-center gap-1.5 rounded-full border border-blue-200 bg-blue-50 px-4 py-1.5 text-xs font-medium text-blue-600 transition-colors hover:bg-blue-100 active:bg-blue-150 cursor-pointer ${
        className ?? ""
      }`}
    >
      مشاهده جزئیات
      <LuChevronLeft className="w-3.5 h-3.5" />
    </button>
  );
};

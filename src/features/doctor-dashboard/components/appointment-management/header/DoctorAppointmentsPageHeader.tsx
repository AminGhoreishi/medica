"use client";

import { LuPlus, LuPrinter } from "react-icons/lu";
import type { DoctorAppointmentsPageHeaderProps } from "@/types";

export const DoctorAppointmentsPageHeader = ({
  onOpenNewAppointmentModal,
  onPrintList,
  className,
}: DoctorAppointmentsPageHeaderProps) => {
  return (
    <div
      className={`flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pb-4 border-b border-slate-200/80 ${
        className ?? ""
      }`}
      dir="rtl"
    >
      <div className="flex flex-col gap-1">
        <h1 className="text-xl sm:text-2xl font-bold text-slate-900">
          مدیریت نوبت‌های بیماران
        </h1>
        <p className="text-xs sm:text-sm text-slate-500">
          بررسی وضعیت ویزیت‌ها، ثبت نوبت حضوری/تلفنی و پیگیری مراجعین مطب
        </p>
      </div>

      <div className="flex items-center gap-2.5 self-start sm:self-auto">
        <button
          type="button"
          onClick={onPrintList}
          className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl border border-slate-200 bg-white text-xs sm:text-sm font-semibold text-slate-700 hover:bg-slate-50 transition-colors cursor-pointer shadow-2xs"
        >
          <LuPrinter className="w-4 h-4 text-slate-500" />
          <span>چاپ لیست روز</span>
        </button>

        <button
          type="button"
          onClick={onOpenNewAppointmentModal}
          className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-blue-600 text-white text-xs sm:text-sm font-semibold hover:bg-blue-700 transition-colors cursor-pointer shadow-xs"
        >
          <LuPlus className="w-4 h-4" />
          <span>ثبت نوبت دستی</span>
        </button>
      </div>
    </div>
  );
};


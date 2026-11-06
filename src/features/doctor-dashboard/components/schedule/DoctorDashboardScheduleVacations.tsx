"use client";

import { useState } from "react";
import { LuCalendarX, LuPlus, LuTrash2 } from "react-icons/lu";
import type { FormEvent } from "react";
import type { DoctorDashboardScheduleVacationsProps } from "@/types";

export const DoctorDashboardScheduleVacations = ({
  vacations,
  onAddVacation,
  onRemoveVacation,
  className,
}: DoctorDashboardScheduleVacationsProps) => {
  const [date, setDate] = useState("");
  const [reason, setReason] = useState("");

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (!date.trim()) {
      return;
    }
    onAddVacation(date.trim(), reason.trim());
    setDate("");
    setReason("");
  };

  return (
    <div
      className={`p-5 sm:p-6 bg-white rounded-2xl border border-slate-100 shadow-xs flex flex-col gap-4 ${
        className ?? ""
      }`}
    >
      <div className="flex items-center gap-2 pb-3 border-b border-slate-100">
        <LuCalendarX className="w-5 h-5 text-rose-500 shrink-0" />
        <div>
          <h2 className="text-base font-bold text-slate-800">مرخصی‌ها و روزهای مسدود</h2>
          <p className="text-xs text-slate-500 mt-0.5">
            روزهایی که در مطب حضور ندارید را ثبت کنید تا از دریافت نوبت جلوگیری شود.
          </p>
        </div>
      </div>

      <form
        onSubmit={handleSubmit}
        className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 p-3 bg-slate-50 rounded-xl border border-slate-200/70"
      >
        <input
          type="text"
          value={date}
          onChange={(event) => setDate(event.target.value)}
          placeholder="تاریخ (مثال: ۱۴۰۴/۰۹/۱۰)"
          className="flex-1 bg-white border border-slate-200 rounded-lg px-3 py-2 text-xs font-medium text-slate-800 placeholder:text-slate-400 focus:outline-none focus:border-blue-500"
        />
        <input
          type="text"
          value={reason}
          onChange={(event) => setReason(event.target.value)}
          placeholder="علت مرخصی (اختیاری)"
          className="flex-1 bg-white border border-slate-200 rounded-lg px-3 py-2 text-xs font-medium text-slate-800 placeholder:text-slate-400 focus:outline-none focus:border-blue-500"
        />
        <button
          type="submit"
          className="inline-flex items-center justify-center gap-1.5 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-xs font-semibold transition-colors cursor-pointer shrink-0"
        >
          <LuPlus className="w-4 h-4" />
          <span>افزودن مرخصی</span>
        </button>
      </form>

      {vacations.length === 0 ? (
        <span className="text-xs text-slate-400 text-center py-3">
          هنوز هیچ روز مرخصی ثبت نشده است.
        </span>
      ) : (
        <div className="flex flex-col gap-2">
          {vacations.map((vacation) => (
            <div
              key={vacation.id}
              className="flex items-center justify-between gap-3 p-3 rounded-xl bg-slate-50/80 border border-slate-100 text-xs"
            >
              <div className="flex items-center gap-2">
                <span className="font-bold text-slate-800 bg-white px-2.5 py-1 rounded-md border border-slate-200">
                  {vacation.date}
                </span>
                <span className="text-slate-600 font-medium">
                  {vacation.reason || "عدم حضور در مطب"}
                </span>
              </div>
              <button
                type="button"
                onClick={() => onRemoveVacation(vacation.id)}
                aria-label="حذف روز مرخصی"
                className="text-slate-400 hover:text-rose-600 p-1.5 rounded-lg hover:bg-rose-50 transition-colors cursor-pointer"
              >
                <LuTrash2 className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

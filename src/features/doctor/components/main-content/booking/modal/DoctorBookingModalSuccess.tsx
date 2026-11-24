"use client";

import { useState } from "react";
import { LuCheck, LuCopy } from "react-icons/lu";
import type { DoctorBookingModalSuccessProps } from "@/types";

export const DoctorBookingModalSuccess = ({
  trackingCode,
  doctorName,
  selectedDate,
  selectedTime,
  onClose,
}: DoctorBookingModalSuccessProps) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(trackingCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="flex flex-col items-center text-center py-4">
      <div className="w-16 h-16 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center mb-4">
        <LuCheck className="w-8 h-8" />
      </div>

      <h3 className="text-lg font-bold text-slate-800">
        نوبت شما با موفقیت ثبت شد
      </h3>

      <p className="text-xs sm:text-sm text-slate-500 mt-1 max-w-sm">
        نوبت شما برای {doctorName} در تاریخ {selectedDate} ساعت {selectedTime} با
        موفقیت ثبت گردید.
      </p>

      <div className="mt-5 w-full bg-slate-50 border border-slate-200 rounded-2xl p-4 flex items-center justify-between">
        <div className="text-right">
          <span className="block text-[11px] text-slate-400">کد رهگیری نوبت</span>
          <span className="font-mono font-bold text-base text-slate-800 tracking-wider">
            {trackingCode}
          </span>
        </div>

        <button
          type="button"
          onClick={handleCopy}
          className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-xl border border-slate-300 text-slate-700 hover:bg-white transition-colors cursor-pointer"
        >
          <LuCopy className="w-3.5 h-3.5" />
          <span>{copied ? "کپی شد" : "کپی کد"}</span>
        </button>
      </div>

      <button
        type="button"
        onClick={onClose}
        className="w-full mt-6 py-3 rounded-xl bg-blue-600 text-white font-semibold text-sm hover:bg-blue-700 transition-colors cursor-pointer"
      >
        متوجه شدم و بستن
      </button>
    </div>
  );
};

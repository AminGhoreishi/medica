"use client";

import { LuFileText } from "react-icons/lu";
import type { DoctorProfileBioFormProps } from "@/types";

export const DoctorProfileBioForm = ({
  bioSummary,
  bioFull,
  onChange,
  className,
}: DoctorProfileBioFormProps) => {
  return (
    <div
      className={`rounded-2xl border border-slate-100 bg-white p-5 sm:p-6 shadow-2xs flex flex-col gap-4 ${
        className ?? ""
      }`}
      dir="rtl"
    >
      <div className="flex items-center gap-2 text-slate-800 font-bold text-sm sm:text-base border-b border-slate-100 pb-3">
        <LuFileText className="w-5 h-5 text-blue-600" />
        <h2>بیوگرافی و معرفی پزشک</h2>
      </div>

      <div className="flex flex-col gap-1.5">
        <label className="text-xs font-semibold text-slate-700">
          خلاصه بیوگرافی (نمایش در بالای صفحه پزشک)
        </label>
        <textarea
          rows={2}
          value={bioSummary}
          onChange={(e) => onChange("bioSummary", e.target.value)}
          placeholder="مثال: روانپزشک و متخصص اعصاب و روان با بیش از ۱۰ سال سابقه درمان..."
          className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-xs sm:text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 leading-relaxed"
        />
      </div>

      <div className="flex flex-col gap-1.5">
        <label className="text-xs font-semibold text-slate-700">
          بیوگرافی و سوابق کامل پزشک
        </label>
        <textarea
          rows={5}
          value={bioFull}
          onChange={(e) => onChange("bioFull", e.target.value)}
          placeholder="سوابق تحصیلی، گواهینامه‌ها، دوره‌های تکمیلی، مقالات و حوزه تخصصی..."
          className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-xs sm:text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 leading-relaxed"
        />
      </div>
    </div>
  );
};


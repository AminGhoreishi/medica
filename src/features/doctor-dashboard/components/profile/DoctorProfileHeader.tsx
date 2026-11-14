"use client";

import { LuSave } from "react-icons/lu";
import type { DoctorProfileHeaderProps } from "@/types";

export const DoctorProfileHeader = ({
  isSaving,
  onSave,
  formId,
  className,
}: DoctorProfileHeaderProps) => {
  return (
    <div
      className={`flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pb-4 border-b border-slate-200/80 ${
        className ?? ""
      }`}
      dir="rtl"
    >
      <div className="flex flex-col gap-1">
        <h1 className="text-xl sm:text-2xl font-bold text-slate-900">
          تنظیمات پروفایل و مطب
        </h1>
        <p className="text-xs sm:text-sm text-slate-500">
          ویرایش بیوگرافی، اطلاعات تماس مطب، هزینه ویزیت و تصاویر گالری
        </p>
      </div>

      <button
        type={formId ? "submit" : "button"}
        form={formId}
        onClick={onSave}
        disabled={isSaving}
        className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-blue-600 text-white text-xs sm:text-sm font-semibold hover:bg-blue-700 disabled:opacity-50 transition-all cursor-pointer shadow-xs self-start sm:self-auto"
      >
        <LuSave className="w-4 h-4" />
        <span>{isSaving ? "در حال ذخیره..." : "ذخیره تغییرات"}</span>
      </button>
    </div>
  );
};


import Link from "next/link";
import { LuInfo, LuCalendarPlus } from "react-icons/lu";
import type { BaseComponentProps } from "@/types";

export const UserDashboardHealthAlert = ({ className }: BaseComponentProps) => {
  return (
    <div
      className={`p-4 sm:p-5 rounded-2xl bg-linear-to-r from-cyan-50 via-teal-50/50 to-white border border-cyan-100 flex flex-col sm:flex-row sm:items-center justify-between gap-4 ${
        className ?? ""
      }`}
    >
      <div className="flex items-start gap-3">
        <div className="w-9 h-9 rounded-xl bg-cyan-100 text-[#0096a6] flex items-center justify-center shrink-0">
          <LuInfo className="w-5 h-5" />
        </div>
        <div>
          <h4 className="text-xs font-bold text-slate-800">راهنمای حضور در مطب و ویزیت</h4>
          <p className="text-xs text-slate-600 mt-1 leading-relaxed">
            لطفاً ۱۵ دقیقه قبل از زمان مقرر در مطب حضور یابید. همراه داشتن کارت ملی و سوابق پزشکی قبلی الزامی است.
          </p>
        </div>
      </div>

      <Link
        href="/doctors"
        className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 bg-[#0096a6] hover:bg-[#008394] text-white rounded-xl text-xs font-bold transition-colors shrink-0 shadow-xs"
      >
        <LuCalendarPlus className="w-4 h-4" />
        <span>رزرو نوبت جدید</span>
      </Link>
    </div>
  );
};

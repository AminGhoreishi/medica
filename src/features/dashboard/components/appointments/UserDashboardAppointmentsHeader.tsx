import Link from "next/link";
import { LuCalendar, LuSearch, LuChevronLeft } from "react-icons/lu";
import { toPersianDigits } from "@/utils";
import type { UserDashboardAppointmentsHeaderProps } from "@/types";

export const UserDashboardAppointmentsHeader = ({
  count,
  className,
}: UserDashboardAppointmentsHeaderProps) => {
  return (
    <div
      className={`bg-white rounded-2xl p-6 border border-slate-100 shadow-xs flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 ${
        className ?? ""
      }`}
      dir="rtl"
    >
      <div className="flex flex-col gap-1.5">
        <div className="flex items-center gap-2 text-xs text-slate-400">
          <Link href="/dashboard" className="hover:text-slate-600 transition-colors">
            پیشخوان کاربری
          </Link>
          <LuChevronLeft className="w-3.5 h-3.5" />
          <span className="text-[#0096a6] font-semibold">نوبت‌های من</span>
        </div>

        <div className="flex items-center gap-2.5 mt-1">
          <div className="w-9 h-9 rounded-xl bg-cyan-50 text-[#0096a6] flex items-center justify-center">
            <LuCalendar className="w-5 h-5 text-[#0096a6]" />
          </div>
          <h1 className="text-lg sm:text-xl font-bold text-slate-800">نوبت‌های من</h1>
          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-bold bg-slate-100 text-slate-700 font-dana ss02">
            {toPersianDigits(count)} نوبت
          </span>
        </div>

        <p className="text-xs text-slate-500 font-medium">
          مشاهده، پیگیری وضعیت و مدیریت نوبت‌های ویزیت حضوری و آنلاین شما در سامانه
        </p>
      </div>

      <Link
        href="/doctors"
        className="inline-flex items-center gap-2 px-4 py-2.5 bg-[#0096a6] hover:bg-[#008394] text-white text-xs font-semibold rounded-xl transition-all shadow-xs shrink-0 self-stretch sm:self-auto justify-center"
      >
        <LuSearch className="w-4 h-4" />
        <span>رزرو نوبت جدید</span>
      </Link>
    </div>
  );
};

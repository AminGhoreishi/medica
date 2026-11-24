import { LuChevronLeft, LuChevronRight } from "react-icons/lu";
import type { DoctorBookingMonthNavProps } from "@/types";

export const DoctorBookingMonthNav = ({
  monthTitle,
  onPreviousMonth,
  onNextMonth,
  canGoPrevious = true,
  canGoNext = true,
  className,
}: DoctorBookingMonthNavProps) => {
  return (
    <div
      className={`w-full rounded-2xl border border-slate-200/90 bg-white py-2.5 px-3 sm:px-4 flex items-center justify-between shadow-2xs ${
        className ?? ""
      }`}
    >
      <button
        type="button"
        onClick={onPreviousMonth}
        disabled={!canGoPrevious}
        aria-label="ماه قبل"
        className="w-8 h-8 rounded-lg flex items-center justify-center text-slate-600 hover:bg-slate-100 disabled:opacity-30 disabled:hover:bg-transparent transition-colors cursor-pointer disabled:cursor-not-allowed"
      >
        <LuChevronRight className="w-4 h-4" />
      </button>

      <span className="font-bold text-slate-800 text-sm sm:text-base select-none">
        {monthTitle}
      </span>

      <button
        type="button"
        onClick={onNextMonth}
        disabled={!canGoNext}
        aria-label="ماه بعد"
        className="w-8 h-8 rounded-lg flex items-center justify-center text-slate-600 hover:bg-slate-100 disabled:opacity-30 disabled:hover:bg-transparent transition-colors cursor-pointer disabled:cursor-not-allowed"
      >
        <LuChevronLeft className="w-4 h-4" />
      </button>
    </div>
  );
};

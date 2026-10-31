import { LuCalendarCheck } from "react-icons/lu";
import type { DoctorBookingHeaderProps } from "@/types";

export const DoctorBookingHeader = ({
  title = "رزرو نوبت",
  subtitle = "انتخاب تاریخ و ساعت",
  className,
}: DoctorBookingHeaderProps) => {
  return (
    <div className={`flex flex-col gap-1 ${className ?? ""}`}>
      <div className="flex items-center gap-2">
        <LuCalendarCheck className="w-5 h-5 sm:w-6 sm:h-6 text-blue-600 shrink-0" />
        <h2 className="text-base sm:text-lg font-bold text-slate-900 select-none">
          {title}
        </h2>
      </div>
      <p className="text-xs sm:text-sm text-slate-500 font-medium select-none">
        {subtitle}
      </p>
    </div>
  );
};

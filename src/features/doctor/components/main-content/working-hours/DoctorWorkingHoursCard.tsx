import type { DoctorWorkingHoursCardProps } from "@/types";

export const DoctorWorkingHoursCard = ({
  dayItem,
  className,
}: DoctorWorkingHoursCardProps) => {
  const isHoliday = dayItem.status === "holiday";

  if (isHoliday) {
    return (
      <div
        className={`flex flex-col items-center justify-between p-3.5 rounded-2xl bg-rose-50/70 border border-rose-100/90 text-center min-h-[96px] ${className ?? ""}`}
      >
        <span className="font-bold text-xs sm:text-sm text-rose-500">
          {dayItem.day}
        </span>
        <div className="mt-auto inline-flex items-center gap-1.5 text-rose-500 text-[11px] sm:text-xs font-medium">
          <span className="w-1.5 h-1.5 rounded-full bg-rose-500 shrink-0" />
          <span>تعطیل</span>
        </div>
      </div>
    );
  }

  return (
    <div
      className={`flex flex-col items-center justify-between p-3.5 rounded-2xl bg-white border border-slate-200/80 text-center min-h-[96px] shadow-xs ${className ?? ""}`}
    >
      <span className="font-bold text-xs sm:text-sm text-slate-800">
        {dayItem.day}
      </span>
      {dayItem.hours && (
        <span className="text-[11px] sm:text-xs text-emerald-600 font-semibold font-dana mt-1">
          {dayItem.hours}
        </span>
      )}
      <div className="mt-2 inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-600 text-[10px] sm:text-[11px] font-medium">
        <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 shrink-0" />
        <span>فعال</span>
      </div>
    </div>
  );
};


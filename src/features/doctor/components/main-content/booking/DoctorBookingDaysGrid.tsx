import { DoctorBookingDayCell } from "./DoctorBookingDayCell";
import { DEFAULT_BOOKING_WEEKDAYS } from "../../../constants";
import type { DoctorBookingDaysGridProps } from "@/types";

export const DoctorBookingDaysGrid = ({
  days,
  selectedDate,
  onSelectDay,
  className,
}: DoctorBookingDaysGridProps) => {
  return (
    <div className={`flex flex-col gap-2.5 ${className ?? ""}`}>
      <div className="grid grid-cols-7 gap-2 sm:gap-2.5 text-center">
        {DEFAULT_BOOKING_WEEKDAYS.map((weekday) => (
          <div
            key={weekday}
            className="text-xs sm:text-sm font-medium text-slate-500 py-1 select-none"
          >
            {weekday}
          </div>
        ))}
      </div>

      <div
        className="grid grid-cols-7 gap-2 sm:gap-2.5"
        role="grid"
        aria-label="تقویم نوبت‌دهی"
      >
        {days.map((day) => (
          <DoctorBookingDayCell
            key={day.date}
            day={day}
            isSelected={day.date === selectedDate}
            onSelectDay={onSelectDay}
          />
        ))}
      </div>
    </div>
  );
};

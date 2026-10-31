import type { DoctorBookingDayCellProps } from "@/types";

export const DoctorBookingDayCell = ({
  day,
  isSelected,
  onSelectDay,
  className,
}: DoctorBookingDayCellProps) => {
  if (day.dayNumber === 0) {
    return <div className="h-11 sm:h-12 w-full select-none" aria-hidden="true" />;
  }

  const isAvailable = day.status === "available";

  const getStatusClasses = () => {
    if (isSelected) {
      return "bg-blue-600 text-white font-bold shadow-sm";
    }

    if (day.status === "holiday") {
      return "bg-rose-50/70 text-rose-400 cursor-not-allowed";
    }

    if (day.status === "full") {
      return "bg-rose-50 text-rose-500 cursor-not-allowed";
    }

    return "bg-emerald-50 text-emerald-800 hover:bg-emerald-100 hover:text-emerald-900 cursor-pointer active:scale-95";
  };

  const handleClick = () => {
    if (!isAvailable && !isSelected) {
      return;
    }
    onSelectDay(day.date);
  };

  return (
    <button
      type="button"
      onClick={handleClick}
      disabled={!isAvailable && !isSelected}
      aria-label={`روز ${day.persianDayNumber}`}
      aria-pressed={isSelected}
      className={`h-11 sm:h-12 w-full rounded-xl sm:rounded-2xl flex items-center justify-center text-xs sm:text-sm md:text-base font-semibold transition-all duration-150 select-none ${getStatusClasses()} ${
        className ?? ""
      }`}
    >
      {day.persianDayNumber}
    </button>
  );
};

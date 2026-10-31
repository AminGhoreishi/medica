import { DEFAULT_BOOKING_LEGEND_ITEMS } from "../../../constants";
import type { DoctorBookingLegendProps } from "@/types";

export const DoctorBookingLegend = ({
  items = DEFAULT_BOOKING_LEGEND_ITEMS,
  className,
}: DoctorBookingLegendProps) => {
  return (
    <div
      className={`flex flex-wrap items-center justify-center gap-4 sm:gap-7 pt-1 pb-2 ${
        className ?? ""
      }`}
      aria-label="راهنمای تقویم"
    >
      {items.map((item) => (
        <div key={item.id} className="flex items-center gap-2 select-none">
          <span
            className={`w-2.5 h-2.5 rounded-full shrink-0 ${item.colorClass}`}
            aria-hidden="true"
          />
          <span className="text-xs sm:text-sm text-slate-600 font-medium">
            {item.label}
          </span>
        </div>
      ))}
    </div>
  );
};

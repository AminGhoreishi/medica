import { LuCalendar, LuClock, LuUser } from "react-icons/lu";
import type { DoctorBookingModalSummaryProps } from "@/types";

export const DoctorBookingModalSummary = ({
  doctorName,
  selectedDate,
  selectedTime,
}: DoctorBookingModalSummaryProps) => {
  return (
    <div className="bg-sky-50/70 border border-sky-100 rounded-2xl p-3.5 flex flex-wrap items-center justify-between gap-3 text-xs sm:text-sm">
      {doctorName && (
        <div className="flex items-center gap-1.5 text-slate-700">
          <LuUser className="w-4 h-4 text-blue-600" />
          <span className="font-semibold text-slate-900">{doctorName}</span>
        </div>
      )}

      {selectedDate && (
        <div className="flex items-center gap-1.5 text-slate-600">
          <LuCalendar className="w-4 h-4 text-blue-600" />
          <span>{selectedDate}</span>
        </div>
      )}

      {selectedTime && (
        <div className="flex items-center gap-1.5 text-slate-600">
          <LuClock className="w-4 h-4 text-blue-600" />
          <span>ساعت {selectedTime}</span>
        </div>
      )}
    </div>
  );
};


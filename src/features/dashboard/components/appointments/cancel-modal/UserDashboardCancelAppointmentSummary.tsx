import { toPersianDigits } from "@/utils";
import type { UserDashboardCancelAppointmentSummaryProps } from "@/types";

export const UserDashboardCancelAppointmentSummary = ({
  doctorName,
  jalaliDate,
  timeSlot,
  trackingCode,
  className,
}: UserDashboardCancelAppointmentSummaryProps) => {
  return (
    <div
      className={`p-3 rounded-xl bg-slate-50 border border-slate-100 text-xs space-y-1.5 ${
        className ?? ""
      }`}
    >
      <div className="flex justify-between">
        <span className="text-slate-400">پزشک معالج:</span>
        <span className="font-bold text-slate-700">{doctorName}</span>
      </div>
      <div className="flex justify-between">
        <span className="text-slate-400">زمان نوبت:</span>
        <span className="font-semibold text-slate-700 font-dana ss02">
          {toPersianDigits(jalaliDate)} — ساعت {toPersianDigits(timeSlot)}
        </span>
      </div>
      <div className="flex justify-between">
        <span className="text-slate-400">کد رهگیری:</span>
        <span className="font-mono text-cyan-700 font-bold">{trackingCode}</span>
      </div>
    </div>
  );
};
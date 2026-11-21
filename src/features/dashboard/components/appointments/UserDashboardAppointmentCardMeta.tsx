import { LuCalendar, LuClock, LuMapPin } from "react-icons/lu";
import { toPersianDigits } from "@/utils";
import type { UserDashboardAppointmentCardMetaProps } from "@/types";

export const UserDashboardAppointmentCardMeta = ({
  jalaliDate,
  timeSlot,
  clinicName,
  clinicAddress,
  trackingCode,
  fee,
  className,
}: UserDashboardAppointmentCardMetaProps) => {
  return (
    <div className={`flex flex-col gap-3 ${className ?? ""}`} dir="rtl">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs text-slate-600">
        <div className="flex items-center gap-2 p-2.5 rounded-xl bg-slate-50/70 border border-slate-100">
          <LuCalendar className="w-4 h-4 text-cyan-700 shrink-0" />
          <span>تاریخ ویزیت:</span>
          <span className="font-bold text-slate-800 font-dana ss02">
            {toPersianDigits(jalaliDate)}
          </span>
        </div>

        <div className="flex items-center gap-2 p-2.5 rounded-xl bg-slate-50/70 border border-slate-100">
          <LuClock className="w-4 h-4 text-cyan-700 shrink-0" />
          <span>ساعت نوبت:</span>
          <span className="font-bold text-slate-800 font-dana ss02">
            {toPersianDigits(timeSlot)}
          </span>
        </div>
      </div>

      <div className="flex items-start gap-2 text-xs text-slate-500 leading-relaxed">
        <LuMapPin className="w-4 h-4 text-slate-400 shrink-0 mt-0.5" />
        <span>
          <strong className="text-slate-700">{clinicName}: </strong>
          {clinicAddress}
        </span>
      </div>

      <div className="flex flex-wrap items-center gap-3 text-xs pt-1">
        <span className="text-slate-400">کد پیگیری:</span>
        <span className="font-mono font-bold text-slate-700 bg-slate-100 px-2 py-0.5 rounded-md font-dana ss02">
          {toPersianDigits(trackingCode)}
        </span>
        <span className="text-slate-300">•</span>
        <span className="font-bold text-slate-800 font-dana ss02">
          {toPersianDigits(fee.toLocaleString())} تومان
        </span>
      </div>
    </div>
  );
};

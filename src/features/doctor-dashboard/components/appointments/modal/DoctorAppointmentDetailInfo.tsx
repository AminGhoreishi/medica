import { LuPhone, LuIdCard, LuCalendar, LuClock, LuHash } from "react-icons/lu";
import type { DoctorAppointmentDetailInfoProps } from "@/types";

export const DoctorAppointmentDetailInfo = ({
  appointment,
  className,
}: DoctorAppointmentDetailInfoProps) => {
  return (
    <div className={`flex flex-col gap-4 py-2 text-xs sm:text-sm ${className ?? ""}`}>
      <div className="rounded-2xl bg-slate-50 p-4 border border-slate-100 flex flex-col gap-3">
        <div className="flex items-center justify-between border-b border-slate-200/60 pb-2.5">
          <span className="font-bold text-slate-800 text-sm sm:text-base">
            {appointment.patientName}
          </span>
          <span className="text-slate-500">{appointment.serviceType}</span>
        </div>

        <div className="grid grid-cols-2 gap-3 text-slate-600">
          <div className="flex items-center gap-2">
            <LuPhone className="w-4 h-4 text-blue-500 shrink-0" />
            <span className="font-mono">{appointment.phone}</span>
          </div>
          <div className="flex items-center gap-2">
            <LuIdCard className="w-4 h-4 text-blue-500 shrink-0" />
            <span>کد ملی: {appointment.nationalCode || "ثبت نشده"}</span>
          </div>
          <div className="flex items-center gap-2">
            <LuCalendar className="w-4 h-4 text-blue-500 shrink-0" />
            <span>{appointment.date}</span>
          </div>
          <div className="flex items-center gap-2">
            <LuClock className="w-4 h-4 text-blue-500 shrink-0" />
            <span className="font-bold text-slate-800">{appointment.time}</span>
          </div>
        </div>

        <div className="flex items-center gap-2 pt-1 border-t border-slate-200/60 text-slate-500">
          <LuHash className="w-4 h-4 text-slate-400 shrink-0" />
          <span>
            کد پیگیری: <strong className="font-mono text-slate-700">{appointment.trackingCode}</strong>
          </span>
        </div>
      </div>

      <div className="flex flex-col gap-1.5">
        <span className="font-semibold text-slate-700">علت مراجعه یا توضیحات بیمار:</span>
        <div className="rounded-xl border border-slate-200 bg-white p-3 text-slate-600 leading-relaxed min-h-[60px]">
          {appointment.notes || "توضیحاتی توسط بیمار ثبت نشده است."}
        </div>
      </div>
    </div>
  );
};


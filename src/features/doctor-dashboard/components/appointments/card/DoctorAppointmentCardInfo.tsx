import { LuIdCard, LuCalendarDays, LuClock, LuPhone } from "react-icons/lu";
import type { DoctorAppointmentCardInfoProps } from "@/types";
import type { IconType } from "react-icons";

const InfoItem = ({
  icon: Icon,
  value,
  label,
}: {
  icon: IconType;
  value: string;
  label: string;
}) => (
  <div className="flex items-center gap-2 min-w-0">
    <div className="flex items-center justify-center w-8 h-8 rounded-full bg-blue-50 shrink-0">
      <Icon className="w-4 h-4 text-blue-500" />
    </div>
    <div className="flex flex-col min-w-0">
      <span className="text-xs sm:text-sm font-medium text-slate-800 truncate">{value}</span>
      <span className="text-[10px] sm:text-xs text-slate-400">{label}</span>
    </div>
  </div>
);

export const DoctorAppointmentCardInfo = ({
  date,
  time,
  phone,
  nationalCode,
  className,
}: DoctorAppointmentCardInfoProps) => (
  <div className={`grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-5 ${className ?? ""}`}>
    <InfoItem icon={LuClock} value={time} label="ساعت نوبت" />
    <InfoItem icon={LuCalendarDays} value={date} label="تاریخ" />
    <InfoItem icon={LuPhone} value={phone} label="شماره تماس" />
    <InfoItem icon={LuIdCard} value={nationalCode || "ثبت نشده"} label="کد ملی" />
  </div>
);

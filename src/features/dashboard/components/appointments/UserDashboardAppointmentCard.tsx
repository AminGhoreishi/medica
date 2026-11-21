import Link from "next/link";
import {
  LuStethoscope,
  LuRotateCcw,
  LuExternalLink,
  LuCircleCheck,
  LuCircleX,
  LuClock3,
} from "react-icons/lu";
import { UserDashboardAppointmentCardMeta } from "./UserDashboardAppointmentCardMeta";
import type {
  UserDashboardAppointmentCardProps,
  UserDashboardAppointmentStatus,
} from "@/types";

const STATUS_CONFIG: Record<
  UserDashboardAppointmentStatus,
  { bg: string; text: string; border: string; icon: React.ComponentType<{ className?: string }> }
> = {
  confirmed: {
    bg: "bg-cyan-50",
    text: "text-[#0096a6]",
    border: "border-cyan-200/70",
    icon: LuClock3,
  },
  completed: {
    bg: "bg-emerald-50",
    text: "text-emerald-700",
    border: "border-emerald-200/70",
    icon: LuCircleCheck,
  },
  cancelled: {
    bg: "bg-rose-50",
    text: "text-rose-700",
    border: "border-rose-200/70",
    icon: LuCircleX,
  },
  pending: {
    bg: "bg-amber-50",
    text: "text-amber-700",
    border: "border-amber-200/70",
    icon: LuClock3,
  },
};

export const UserDashboardAppointmentCard = ({
  appointment,
  className,
}: UserDashboardAppointmentCardProps) => {
  const statusConfig = STATUS_CONFIG[appointment.status] ?? STATUS_CONFIG.confirmed;
  const StatusIcon = statusConfig.icon;

  return (
    <div
      className={`bg-white rounded-2xl p-5 border border-slate-100 shadow-xs flex flex-col gap-4 transition-all hover:border-slate-200 ${
        className ?? ""
      }`}
      dir="rtl"
    >
      <div className="flex flex-wrap items-start justify-between gap-3 pb-3 border-b border-slate-100">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-2xl bg-cyan-50 border border-cyan-100 text-[#0096a6] flex items-center justify-center shrink-0 font-bold text-base">
            {appointment.doctorName.replace("دکتر ", "").slice(0, 1)}
          </div>

          <div className="flex flex-col gap-0.5">
            <Link
              href={`/doctor/${appointment.doctorSlug}`}
              className="text-base font-bold text-slate-800 hover:text-[#0096a6] transition-colors"
            >
              {appointment.doctorName}
            </Link>
            <span className="text-xs text-slate-500 flex items-center gap-1">
              <LuStethoscope className="w-3.5 h-3.5 text-cyan-600" />
              <span>{appointment.doctorSpecialty}</span>
            </span>
          </div>
        </div>

        <span
          className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold border ${statusConfig.bg} ${statusConfig.text} ${statusConfig.border}`}
        >
          <StatusIcon className="w-3.5 h-3.5" />
          <span>{appointment.statusLabel}</span>
        </span>
      </div>

      <UserDashboardAppointmentCardMeta
        jalaliDate={appointment.jalaliDate}
        timeSlot={appointment.timeSlot}
        clinicName={appointment.clinicName}
        clinicAddress={appointment.clinicAddress}
        trackingCode={appointment.trackingCode}
        fee={appointment.fee}
      />

      <div className="flex items-center justify-end gap-2 pt-3 border-t border-slate-100 mt-auto">
        <Link
          href={`/doctor/${appointment.doctorSlug}`}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-slate-50 hover:bg-slate-100 text-slate-700 rounded-xl text-xs font-semibold transition-colors"
        >
          <LuExternalLink className="w-3.5 h-3.5 text-slate-500" />
          <span>پروفایل پزشک</span>
        </Link>

        <Link
          href={`/doctor/${appointment.doctorSlug}`}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-cyan-50 hover:bg-cyan-100 text-[#0096a6] rounded-xl text-xs font-semibold transition-colors"
        >
          <LuRotateCcw className="w-3.5 h-3.5" />
          <span>نوبت مجدد</span>
        </Link>
      </div>
    </div>
  );
};

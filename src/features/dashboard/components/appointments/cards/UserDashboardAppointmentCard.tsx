import Link from "next/link";
import {
  LuStethoscope,
  LuRotateCcw,
  LuExternalLink,
  LuBan,
} from "react-icons/lu";
import { Button } from "@/components/ui";
import { UserDashboardAppointmentCardMeta } from "./UserDashboardAppointmentCardMeta";
import { USER_DASHBOARD_APPOINTMENT_STATUS_CONFIG } from "../../../constants";
import type { UserDashboardAppointmentCardProps } from "@/types";

export const UserDashboardAppointmentCard = ({
  appointment,
  onCancelClick,
  className,
}: UserDashboardAppointmentCardProps) => {
  const statusConfig =
    USER_DASHBOARD_APPOINTMENT_STATUS_CONFIG[appointment.status] ??
    USER_DASHBOARD_APPOINTMENT_STATUS_CONFIG.confirmed;
  const StatusIcon = statusConfig.icon;
  const canCancel =
    appointment.status === "confirmed" || appointment.status === "pending";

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
        {canCancel && onCancelClick && (
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={() => onCancelClick(appointment)}
            className="text-rose-600 hover:text-rose-700 hover:bg-rose-50 border-rose-200 text-xs h-8 px-2.5 ml-auto"
          >
            <LuBan className="size-3.5 ml-1" />
            <span>لغو نوبت</span>
          </Button>
        )}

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
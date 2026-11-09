import Image from "next/image";
import { LuCircleUser } from "react-icons/lu";
import { DoctorAppointmentStatusBadge } from "./DoctorAppointmentStatusBadge";
import { DoctorAppointmentCardInfo } from "./DoctorAppointmentCardInfo";
import { DoctorAppointmentCardActions } from "./DoctorAppointmentCardActions";
import type { DoctorAppointmentCardProps } from "@/types";

export const DoctorAppointmentCard = ({
  appointment,
  onStatusChange,
  onOpenDetail,
  className,
}: DoctorAppointmentCardProps) => (
  <article
    className={`flex flex-col gap-4 rounded-2xl border border-slate-100 bg-white p-4 sm:p-5 shadow-[0_1px_8px_rgba(0,0,0,0.04)] transition-shadow hover:shadow-[0_2px_16px_rgba(0,0,0,0.07)] ${
      className ?? ""
    }`}
    dir="rtl"
  >
    <div className="flex items-start justify-between gap-3">
      <div className="flex items-center gap-3">
        {appointment.avatarUrl ? (
          <div className="relative w-11 h-11 sm:w-12 sm:h-12 shrink-0 rounded-full overflow-hidden border border-slate-100">
            <Image
              src={appointment.avatarUrl}
              alt={appointment.patientName}
              fill
              sizes="48px"
              className="object-cover"
            />
          </div>
        ) : (
          <div className="flex items-center justify-center w-11 h-11 sm:w-12 sm:h-12 shrink-0 rounded-full bg-slate-50 border border-slate-100">
            <LuCircleUser className="w-6 h-6 text-slate-400" />
          </div>
        )}
        <div className="flex flex-col min-w-0">
          <span className="text-sm sm:text-base font-bold text-slate-900 truncate">
            {appointment.patientName}
          </span>
          <span className="text-xs sm:text-sm text-slate-500">{appointment.serviceType}</span>
        </div>
      </div>
      <DoctorAppointmentStatusBadge status={appointment.status} />
    </div>

    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
      <DoctorAppointmentCardInfo
        date={appointment.date}
        time={appointment.time}
        phone={appointment.phone}
        nationalCode={appointment.nationalCode}
        className="flex-1"
      />
      <DoctorAppointmentCardActions
        appointment={appointment}
        onStatusChange={onStatusChange}
        onOpenDetail={onOpenDetail}
        className="self-start sm:self-center shrink-0"
      />
    </div>
  </article>
);

import Link from "next/link";
import {
  LuCalendar,
  LuClock,
  LuPhone,
  LuStethoscope,
  LuUser,
  LuHash,
} from "react-icons/lu";
import { Card, CardContent } from "@/components/ui";
import { cn } from "@/lib/utils";
import { formatNumber, toPersianDigits } from "@/utils";
import { AdminAppointmentActions } from "./AdminAppointmentActions";
import type {
  AdminAppointmentCardProps,
  AppointmentPaymentStatus,
  AppointmentStatus,
} from "@/types";

const APPOINTMENT_STATUS_META: Record<
  AppointmentStatus,
  { label: string; badgeClass: string }
> = {
  pending: {
    label: "در انتظار تایید",
    badgeClass: "bg-amber-50 text-amber-700 border-amber-200",
  },
  confirmed: {
    label: "تایید شده",
    badgeClass: "bg-emerald-50 text-emerald-700 border-emerald-200",
  },
  completed: {
    label: "انجام شده",
    badgeClass: "bg-blue-50 text-blue-700 border-blue-200",
  },
  cancelled: {
    label: "لغو شده",
    badgeClass: "bg-rose-50 text-rose-700 border-rose-200",
  },
  "cancel-request": {
    label: "درخواست لغو",
    badgeClass: "bg-orange-50 text-orange-700 border-orange-200",
  },
  "no-show": {
    label: "عدم حضور",
    badgeClass: "bg-slate-100 text-slate-600 border-slate-200",
  },
};

const PAYMENT_STATUS_LABEL: Record<AppointmentPaymentStatus, string> = {
  paid: "پرداخت‌شده",
  pay_at_clinic: "پرداخت در مطب",
  unpaid: "پرداخت‌نشده",
  refunded: "مستردشده",
};

export const AdminAppointmentCard = ({
  appointment,
  onActionSuccess,
  className,
}: AdminAppointmentCardProps) => {
  const statusMeta = APPOINTMENT_STATUS_META[appointment.status];

  return (
    <Card className={cn("border border-slate-100 shadow-xs bg-white", className)}>
      <CardContent className="p-5 flex flex-col gap-4">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div className="flex flex-col gap-1.5">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 text-sm font-bold text-slate-800">
                <LuUser className="size-4 text-[#0096a6]" />
                <span>{appointment.patientName}</span>
              </span>
              <span className="text-xs text-slate-400">·</span>
              <span className="inline-flex items-center gap-1 text-xs text-slate-600">
                <LuPhone className="size-3.5 text-slate-400" />
                <span>{toPersianDigits(appointment.patientPhone)}</span>
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-2 text-xs text-slate-600">
              <LuStethoscope className="size-3.5 text-slate-400" />
              {appointment.doctorSlug ? (
                <Link
                  href={`/doctor/${appointment.doctorSlug}`}
                  className="font-semibold text-indigo-700 hover:underline"
                >
                  {appointment.doctorName}
                </Link>
              ) : (
                <span className="font-semibold text-slate-700">
                  {appointment.doctorName}
                </span>
              )}
              {appointment.doctorSpecialty ? (
                <span className="text-slate-400">({appointment.doctorSpecialty})</span>
              ) : null}
            </div>
          </div>

          <span
            className={cn(
              "px-2.5 py-1 rounded-full text-[11px] font-semibold border shrink-0",
              statusMeta.badgeClass
            )}
          >
            {statusMeta.label}
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 p-3 rounded-xl bg-slate-50/80 text-xs">
          <div className="flex items-center gap-2 text-slate-600">
            <LuCalendar className="size-4 text-slate-400 shrink-0" />
            <span>تاریخ: {toPersianDigits(appointment.jalaliDate)}</span>
          </div>
          <div className="flex items-center gap-2 text-slate-600">
            <LuClock className="size-4 text-slate-400 shrink-0" />
            <span>ساعت: {toPersianDigits(appointment.timeSlot)}</span>
          </div>
          <div className="flex items-center gap-2 text-slate-600">
            <LuHash className="size-4 text-slate-400 shrink-0" />
            <span>کد پیگیری: {toPersianDigits(appointment.trackingCode)}</span>
          </div>
          <div className="text-slate-600">
            <span>
              هزینه:{" "}
              {appointment.fee > 0
                ? `${toPersianDigits(formatNumber(appointment.fee))} تومان`
                : "رایگان"}
            </span>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-slate-100">
          <div className="flex items-center gap-2 text-xs text-slate-500">
            <span>خدمت: {appointment.serviceType}</span>
            <span>·</span>
            <span>وضعیت پرداخت: {PAYMENT_STATUS_LABEL[appointment.paymentStatus]}</span>
          </div>

          <AdminAppointmentActions
            appointmentId={appointment.id}
            status={appointment.status}
            onSuccess={onActionSuccess}
          />
        </div>
      </CardContent>
    </Card>
  );
};

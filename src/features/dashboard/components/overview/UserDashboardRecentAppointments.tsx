import Link from "next/link";
import {
  LuCalendar,
  LuClock,
  LuChevronLeft,
  LuRotateCcw,
  LuCircleCheck,
  LuCircleX,
  LuClock3,
} from "react-icons/lu";
import type {
  UserDashboardAppointmentItem,
  UserDashboardAppointmentStatus,
  UserDashboardRecentAppointmentsProps,
} from "@/types";

const STATUS_ICONS: Record<
  UserDashboardAppointmentStatus,
  React.ComponentType<{ className?: string }>
> = {
  confirmed: LuClock3,
  completed: LuCircleCheck,
  cancelled: LuCircleX,
  pending: LuClock3,
};

const STATUS_STYLES: Record<
  UserDashboardAppointmentStatus,
  { bg: string; text: string; border: string }
> = {
  confirmed: {
    bg: "bg-cyan-50",
    text: "text-cyan-700",
    border: "border-cyan-200/60",
  },
  completed: {
    bg: "bg-emerald-50",
    text: "text-emerald-700",
    border: "border-emerald-200/60",
  },
  cancelled: {
    bg: "bg-rose-50",
    text: "text-rose-700",
    border: "border-rose-200/60",
  },
  pending: {
    bg: "bg-amber-50",
    text: "text-amber-700",
    border: "border-amber-200/60",
  },
};

export const UserDashboardRecentAppointments = ({
  appointments,
  className,
}: UserDashboardRecentAppointmentsProps) => {
  return (
    <section className={`bg-white rounded-2xl p-5 sm:p-6 border border-slate-100 shadow-xs ${className ?? ""}`}>
      <div className="flex items-center justify-between pb-4 border-b border-slate-100 mb-4">
        <div>
          <h3 className="text-base font-bold text-slate-800">سوابق نوبت‌های اخیر</h3>
          <p className="text-xs text-slate-400 mt-0.5">مشاهده و پیگیری نوبت‌های قبلی یا ثبت مجدد</p>
        </div>

        <Link
          href="/dashboard/appointments"
          className="inline-flex items-center gap-1 text-xs font-bold text-[#0096a6] hover:text-[#008394] transition-colors"
        >
          <span>همه نوبت‌ها</span>
          <LuChevronLeft className="w-4 h-4" />
        </Link>
      </div>

      {appointments.length === 0 ? (
        <div className="py-10 text-center flex flex-col items-center justify-center">
          <div className="w-12 h-12 rounded-2xl bg-slate-50 text-slate-400 flex items-center justify-center mb-3">
            <LuCalendar className="w-6 h-6" />
          </div>
          <h4 className="text-sm font-bold text-slate-700">سوابق نوبتی یافت نشد</h4>
          <p className="text-xs text-slate-400 mt-1 max-w-sm">
            تاکنون سابقه‌ای از نوبت یا ویزیت برای شما در سامانه ثبت نشده است.
          </p>
        </div>
      ) : (
        <div className="flex flex-col divide-y divide-slate-100">
          {appointments.map((item: UserDashboardAppointmentItem) => {
            const StatusIcon = STATUS_ICONS[item.status] ?? LuClock3;
            const statusStyle = STATUS_STYLES[item.status] ?? STATUS_STYLES.confirmed;

            return (
              <div
                key={item.id}
                className="py-4 first:pt-1 last:pb-1 flex flex-col md:flex-row md:items-center justify-between gap-4"
              >
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-xl bg-slate-50 border border-slate-100 flex items-center justify-center shrink-0 text-slate-500 font-bold text-sm">
                    {item.doctorName.replace("دکتر ", "").slice(0, 1)}
                  </div>

                  <div>
                    <div className="flex items-center gap-2">
                      <Link
                        href={`/doctor/${item.doctorSlug}`}
                        className="text-sm font-bold text-slate-800 hover:text-[#0096a6] transition-colors"
                      >
                        {item.doctorName}
                      </Link>
                      <span
                        className={`inline-flex items-center gap-1 text-[11px] font-semibold px-2 py-0.5 rounded-full border ${statusStyle.bg} ${statusStyle.text} ${statusStyle.border}`}
                      >
                        <StatusIcon className="w-3 h-3" />
                        <span>{item.statusLabel}</span>
                      </span>
                    </div>

                    <p className="text-xs text-slate-400 mt-0.5">{item.doctorSpecialty}</p>

                    <div className="flex flex-wrap items-center gap-3 text-xs text-slate-500 mt-2">
                      <span className="flex items-center gap-1">
                        <LuCalendar className="w-3.5 h-3.5 text-slate-400" />
                        <span>{item.jalaliDate}</span>
                      </span>
                      <span className="flex items-center gap-1">
                        <LuClock className="w-3.5 h-3.5 text-slate-400" />
                        <span>{item.timeSlot}</span>
                      </span>
                      <span className="text-slate-400">•</span>
                      <span className="font-mono text-slate-600 bg-slate-50 px-1.5 py-0.5 rounded text-[11px]">
                        {item.trackingCode}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-2 self-end md:self-center shrink-0">
                  <Link
                    href={`/doctor/${item.doctorSlug}`}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-slate-50 hover:bg-slate-100 text-slate-700 rounded-xl text-xs font-semibold transition-colors"
                  >
                    <LuRotateCcw className="w-3.5 h-3.5 text-[#0096a6]" />
                    <span>نوبت مجدد</span>
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </section>
  );
};

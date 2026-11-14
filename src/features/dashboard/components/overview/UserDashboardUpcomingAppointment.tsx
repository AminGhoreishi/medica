import Image from "next/image";
import Link from "next/link";
import {
  LuCalendar,
  LuClock,
  LuMapPin,
  LuCircleCheck,
  LuNavigation,
  LuStethoscope,
  LuChevronLeft,
} from "react-icons/lu";
import type { UserDashboardUpcomingAppointmentProps } from "@/types";

export const UserDashboardUpcomingAppointment = ({
  appointment,
  className,
}: UserDashboardUpcomingAppointmentProps) => {
  if (!appointment) {
    return (
      <div
        className={`bg-white rounded-2xl p-8 border border-slate-100 shadow-xs text-center ${
          className ?? ""
        }`}
      >
        <div className="w-12 h-12 rounded-2xl bg-slate-50 text-slate-400 flex items-center justify-center mx-auto mb-3">
          <LuCalendar className="w-6 h-6" />
        </div>
        <h3 className="text-sm font-bold text-slate-700">هیچ نوبت فعالی ندارید</h3>
        <p className="text-xs text-slate-400 mt-1 max-w-sm mx-auto">
          می‌توانید از بخش جستجوی پزشکان، پزشک مورد نظر خود را یافته و نوبت حضوری دریافت کنید.
        </p>
        <Link
          href="/doctors"
          className="mt-4 inline-flex items-center gap-1.5 px-4 py-2 bg-[#0096a6] hover:bg-[#008394] text-white rounded-xl text-xs font-semibold transition-colors"
        >
          <span>جستجوی پزشکان</span>
          <LuChevronLeft className="w-4 h-4" />
        </Link>
      </div>
    );
  }

  return (
    <section
      className={`bg-linear-to-br from-white to-cyan-50/20 rounded-2xl border border-cyan-100/80 p-5 sm:p-6 shadow-xs relative overflow-hidden ${
        className ?? ""
      }`}
    >
      <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-slate-100">
        <div className="flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
          <h3 className="text-sm font-bold text-slate-800">نوبت فعال پیش‌رو</h3>
          <span className="text-xs px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200/60 font-semibold">
            {appointment.statusLabel}
          </span>
        </div>

        <div className="flex items-center gap-2 text-xs text-slate-500 font-medium">
          <span>کد پیگیری:</span>
          <span className="font-mono font-bold text-slate-800 bg-slate-100 px-2 py-0.5 rounded-md">
            {appointment.trackingCode}
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-5 mt-5 items-center">
        <div className="md:col-span-7 flex items-center gap-4">
          <div className="relative w-16 h-16 sm:w-20 sm:h-20 rounded-2xl overflow-hidden bg-slate-100 border border-slate-200/70 shrink-0 shadow-xs">
            {appointment.doctorAvatar ? (
              <Image
                src={appointment.doctorAvatar}
                alt={appointment.doctorName}
                fill
                className="object-cover"
                sizes="80px"
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center text-slate-400">
                <LuStethoscope className="w-8 h-8" />
              </div>
            )}
          </div>

          <div className="min-w-0">
            <Link
              href={`/doctor/${appointment.doctorSlug}`}
              className="text-base font-bold text-slate-800 hover:text-[#0096a6] transition-colors truncate block"
            >
              {appointment.doctorName}
            </Link>
            <p className="text-xs text-slate-500 mt-1 line-clamp-1">{appointment.doctorSpecialty}</p>
            <div className="flex items-center gap-1.5 text-xs text-slate-600 mt-2">
              <LuCircleCheck className="w-4 h-4 text-emerald-600 shrink-0" />
              <span>{appointment.serviceType}</span>
            </div>
          </div>
        </div>

        <div className="md:col-span-5 flex flex-col gap-2 p-3 bg-white/80 rounded-xl border border-slate-100 text-xs">
          <div className="flex items-center gap-2 text-slate-700">
            <LuCalendar className="w-4 h-4 text-[#0096a6] shrink-0" />
            <span className="font-bold">{appointment.jalaliDate}</span>
          </div>
          <div className="flex items-center gap-2 text-slate-700">
            <LuClock className="w-4 h-4 text-[#0096a6] shrink-0" />
            <span>
              ساعت: <strong className="font-bold">{appointment.timeSlot}</strong>
            </span>
          </div>
          <div className="flex items-start gap-2 text-slate-500 pt-1 border-t border-slate-100">
            <LuMapPin className="w-4 h-4 text-slate-400 shrink-0 mt-0.5" />
            <span className="line-clamp-2 leading-relaxed">{appointment.clinicAddress}</span>
          </div>
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 mt-5 pt-4 border-t border-slate-100">
        <span className="text-xs text-slate-400">
          مبلغ ویزیت:{" "}
          <strong className="text-slate-700 font-bold">
            {appointment.fee.toLocaleString("fa-IR")} تومان
          </strong>{" "}
          (پرداخت در مطب)
        </span>

        <div className="flex items-center gap-2">
          <Link
            href={`/doctor/${appointment.doctorSlug}`}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-white hover:bg-slate-50 border border-slate-200 text-slate-700 rounded-xl text-xs font-semibold transition-colors"
          >
            <span>پروفایل پزشک</span>
          </Link>
          <a
            href={`https://nshn.ir`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#0096a6] hover:bg-[#008394] text-white rounded-xl text-xs font-semibold transition-colors shadow-xs"
          >
            <LuNavigation className="w-3.5 h-3.5" />
            <span>مسیریابی مطب</span>
          </a>
        </div>
      </div>
    </section>
  );
};

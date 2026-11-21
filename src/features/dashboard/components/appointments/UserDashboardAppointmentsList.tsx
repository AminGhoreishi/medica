import Link from "next/link";
import { LuCalendar, LuSearch } from "react-icons/lu";
import { UserDashboardAppointmentCard } from "./UserDashboardAppointmentCard";
import type { UserDashboardAppointmentsListProps } from "@/types";

export const UserDashboardAppointmentsList = ({
  appointments,
  onCancelClick,
  className,
}: UserDashboardAppointmentsListProps) => {
  if (appointments.length === 0) {
    return (
      <div
        className={`bg-white rounded-2xl p-10 sm:p-14 border border-slate-100 shadow-xs flex flex-col items-center justify-center text-center ${
          className ?? ""
        }`}
        dir="rtl"
      >
        <div className="w-16 h-16 rounded-3xl bg-cyan-50 text-[#0096a6] flex items-center justify-center mb-4 shadow-2xs">
          <LuCalendar className="w-8 h-8 text-[#0096a6]" />
        </div>

        <h2 className="text-base sm:text-lg font-bold text-slate-800">
          نوبتی در این دسته یافت نشد
        </h2>

        <p className="text-xs sm:text-sm text-slate-400 font-medium max-w-md mt-1.5 leading-relaxed">
          می‌توانید از بخش جستجوی پزشکان، پزشک مورد نظر خود را یافته و در روز و ساعت دلخواه نوبت خود را ثبت نمایید.
        </p>

        <Link
          href="/doctors"
          className="mt-6 inline-flex items-center gap-2 px-5 py-2.5 bg-[#0096a6] hover:bg-[#008394] text-white text-xs sm:text-sm font-semibold rounded-xl transition-all shadow-xs"
        >
          <LuSearch className="w-4 h-4" />
          <span>مشاهده و جستجوی پزشکان</span>
        </Link>
      </div>
    );
  }

  return (
    <div className={`flex flex-col gap-4 ${className ?? ""}`} dir="rtl">
      {appointments.map((appointment) => (
        <UserDashboardAppointmentCard
          key={appointment.id}
          appointment={appointment}
          onCancelClick={onCancelClick}
        />
      ))}
    </div>
  );
};
import Link from "next/link";
import { LuStethoscope, LuArrowLeft, LuLayoutDashboard, LuClock } from "react-icons/lu";
import type { UserDashboardBecomeDoctorCardProps } from "@/types";

export const UserDashboardBecomeDoctorCard = ({
  userRole,
  hasPendingApplication,
  className,
}: UserDashboardBecomeDoctorCardProps) => {
  const isDoctor = userRole === "doctor";

  if (isDoctor) {
    return (
      <div
        className={`bg-linear-to-br from-blue-900 via-indigo-900 to-slate-900 rounded-2xl p-5 text-white shadow-xs relative overflow-hidden ${
          className ?? ""
        }`}
        dir="rtl"
      >
        <div className="flex items-center gap-2 mb-2 text-cyan-300">
          <LuLayoutDashboard className="w-5 h-5" />
          <span className="text-xs font-bold">پنل مدیریت پزشک</span>
        </div>
        <p className="text-xs text-slate-200 leading-relaxed">
          حساب شما به عنوان پزشک فعال است. جهت مدیریت نوبت‌ها و برنامه کاری به پنل پزشک بروید.
        </p>
        <Link
          href="/doctor-dashboard"
          className="mt-3.5 inline-flex items-center justify-center gap-1.5 w-full py-2 bg-white text-blue-900 hover:bg-blue-50 rounded-xl text-xs font-bold transition-all shadow-xs"
        >
          <span>ورود به پنل پزشک</span>
          <LuArrowLeft className="w-4 h-4" />
        </Link>
      </div>
    );
  }

  if (hasPendingApplication) {
    return (
      <div
        className={`bg-linear-to-br from-amber-950 via-slate-900 to-amber-900 rounded-2xl p-5 text-white shadow-xs relative overflow-hidden ${
          className ?? ""
        }`}
        dir="rtl"
      >
        <div className="flex items-center gap-2 mb-2 text-amber-300">
          <LuClock className="w-5 h-5" />
          <span className="text-xs font-bold">درخواست در حال بررسی</span>
        </div>
        <p className="text-xs text-slate-200 leading-relaxed">
          اطلاعات عضویت شما ثبت شده و مدارک شما در انتظار بررسی مدیریت است.
        </p>
        <Link
          href="/dashboard/become-doctor"
          className="mt-3.5 inline-flex items-center justify-center gap-1.5 w-full py-2 bg-amber-400 hover:bg-amber-300 text-slate-950 rounded-xl text-xs font-bold transition-all shadow-xs"
        >
          <span>پیگیری وضعیت درخواست</span>
          <LuArrowLeft className="w-4 h-4" />
        </Link>
      </div>
    );
  }

  return (
    <div
      className={`bg-linear-to-br from-cyan-950 via-teal-900 to-[#0096a6] rounded-2xl p-5 text-white shadow-xs relative overflow-hidden ${
        className ?? ""
      }`}
      dir="rtl"
    >
      <div className="flex items-center gap-2 mb-2 text-cyan-300">
        <LuStethoscope className="w-5 h-5" />
        <span className="text-xs font-bold">پزشک هستید؟</span>
      </div>
      <p className="text-xs text-slate-200 leading-relaxed">
        به خانواده پزشکان پزشک‌یاب بپیوندید و نوبت‌دهی مطب خود را با مدیریت پیشرفته آغاز کنید.
      </p>
      <Link
        href="/dashboard/become-doctor"
        className="mt-3.5 inline-flex items-center justify-center gap-1.5 w-full py-2 bg-white text-[#0096a6] hover:bg-cyan-50 rounded-xl text-xs font-bold transition-all shadow-xs"
      >
        <span>عضویت به عنوان پزشک</span>
        <LuArrowLeft className="w-4 h-4" />
      </Link>
    </div>
  );
};

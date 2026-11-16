import { LuShieldCheck, LuPhone } from "react-icons/lu";
import { UserDashboardSidebarNav } from "./UserDashboardSidebarNav";
import { UserDashboardBecomeDoctorCard } from "./UserDashboardBecomeDoctorCard";
import { DEFAULT_USER_DASHBOARD_NAV_ITEMS } from "../../constants";
import type { UserDashboardSidebarProps } from "@/types";

export const UserDashboardSidebar = ({
  profile,
  navItems = DEFAULT_USER_DASHBOARD_NAV_ITEMS,
  className,
}: UserDashboardSidebarProps) => {
  return (
    <aside className={`flex flex-col gap-6 ${className ?? ""}`}>
      <div className="bg-white rounded-2xl p-6 border border-slate-100 shadow-xs flex flex-col items-center text-center">
        <div className="relative mb-3">
          <div className="w-20 h-20 rounded-full bg-linear-to-tr from-[#0096a6] to-cyan-400 flex items-center justify-center text-white text-2xl font-bold shadow-md">
            {profile.name.slice(0, 1)}
          </div>
          {profile.isVerified && (
            <div className="absolute -bottom-1 -right-1 bg-emerald-500 text-white p-1 rounded-full border-2 border-white shadow-xs">
              <LuShieldCheck className="w-4 h-4" />
            </div>
          )}
        </div>

        <h2 className="text-lg font-bold text-slate-800">{profile.name}</h2>
        <p className="text-xs text-slate-500 mt-1 font-medium">{profile.phone}</p>
        <span className="mt-2 inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-emerald-50 text-emerald-700 border border-emerald-100">
          حساب کاربری تایید شده
        </span>

        <div className="w-full grid grid-cols-2 gap-2 mt-5 pt-5 border-t border-slate-100 text-xs">
          <div className="p-2 rounded-xl bg-slate-50">
            <span className="text-slate-400 block text-[11px]">کد ملی</span>
            <span className="font-semibold text-slate-700 mt-0.5 block">{profile.nationalCode}</span>
          </div>
          <div className="p-2 rounded-xl bg-slate-50">
            <span className="text-slate-400 block text-[11px]">وضعیت پرونده</span>
            <span className="font-semibold text-emerald-600 mt-0.5 block">فعال</span>
          </div>
        </div>
      </div>

      <UserDashboardSidebarNav navItems={navItems} />

      <UserDashboardBecomeDoctorCard
        userRole={profile.role}
        hasPendingApplication={profile.hasPendingDoctorApplication}
      />

      <div className="bg-linear-to-br from-slate-900 to-slate-800 rounded-2xl p-5 text-white shadow-xs">
        <div className="flex items-center gap-2 mb-2 text-cyan-400">
          <LuPhone className="w-4 h-4" />
          <span className="text-xs font-bold">پشتیبانی نوبت‌ها</span>
        </div>
        <p className="text-xs text-slate-300 leading-relaxed">
          سوالی درباره نوبت یا حضور در مطب دارید؟ تیم پشتیبانی آماده راهنمایی شماست.
        </p>
        <a
          href="tel:02191000000"
          className="mt-3 inline-flex items-center justify-center w-full py-2 bg-white/10 hover:bg-white/15 text-white rounded-xl text-xs font-bold transition-colors"
        >
          ۰۲۱-۹۱۰۰۰۰۰۰
        </a>
      </div>
    </aside>
  );
};

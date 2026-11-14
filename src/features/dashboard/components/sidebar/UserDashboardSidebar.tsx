import Link from "next/link";
import {
  LuCalendar,
  LuBookmark,
  LuFileText,
  LuUser,
  LuHeadphones,
  LuLayoutDashboard,
  LuShieldCheck,
  LuLogOut,
  LuPhone,
} from "react-icons/lu";
import type {
  UserDashboardNavId,
  UserDashboardNavItem,
  UserDashboardSidebarProps,
} from "@/types";

const NAV_ICONS: Record<UserDashboardNavId, React.ComponentType<{ className?: string }>> = {
  overview: LuLayoutDashboard,
  appointments: LuCalendar,
  favorites: LuBookmark,
  "medical-records": LuFileText,
  profile: LuUser,
  support: LuHeadphones,
};

export const UserDashboardSidebar = ({
  profile,
  navItems,
  activeNavId = "overview",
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

      <nav className="bg-white rounded-2xl p-3 border border-slate-100 shadow-xs flex flex-col gap-1">
        {navItems.map((item: UserDashboardNavItem) => {
          const Icon = NAV_ICONS[item.id] ?? LuLayoutDashboard;
          const isActive = item.id === activeNavId;

          return (
            <Link
              key={item.id}
              href={item.href}
              className={`flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-semibold transition-all duration-150 ${
                isActive
                  ? "bg-[#0096a6] text-white shadow-xs"
                  : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
              }`}
            >
              <div className="flex items-center gap-2.5">
                <Icon className={`w-4 h-4 ${isActive ? "text-white" : "text-slate-400"}`} />
                <span>{item.label}</span>
              </div>
              {item.badgeCount && item.badgeCount > 0 && (
                <span
                  className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                    isActive ? "bg-white/20 text-white" : "bg-cyan-50 text-[#0096a6]"
                  }`}
                >
                  {item.badgeCount}
                </span>
              )}
            </Link>
          );
        })}

        <div className="pt-2 mt-2 border-t border-slate-100">
          <Link
            href="/login"
            className="flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl text-xs font-semibold text-rose-600 hover:bg-rose-50 transition-colors"
          >
            <LuLogOut className="w-4 h-4 text-rose-500" />
            <span>خروج از حساب</span>
          </Link>
        </div>
      </nav>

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

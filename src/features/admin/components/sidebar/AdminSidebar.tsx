import Link from "next/link";
import { LuShieldCheck, LuArrowLeft, LuGlobe } from "react-icons/lu";
import { cn } from "@/lib/utils";
import { AdminSidebarNav } from "./AdminSidebarNav";
import { DEFAULT_ADMIN_NAV_ITEMS, DEFAULT_ADMIN_PROFILE } from "../../constants";
import type { AdminSidebarProps } from "@/types";

export const AdminSidebar = ({
  profile = DEFAULT_ADMIN_PROFILE,
  navItems = DEFAULT_ADMIN_NAV_ITEMS,
  className,
}: AdminSidebarProps) => {
  return (
    <aside className={cn("flex flex-col gap-6", className)}>
      <div className="bg-white rounded-2xl p-6 border border-slate-100 shadow-xs flex flex-col items-center text-center">
        <div className="relative mb-3">
          <div className="size-20 rounded-full bg-linear-to-tr from-slate-900 via-indigo-950 to-indigo-800 flex items-center justify-center text-white text-2xl font-bold shadow-md">
            {profile.name.slice(0, 1)}
          </div>
          <div className="absolute -bottom-1 -right-1 bg-indigo-600 text-white p-1 rounded-full border-2 border-white shadow-xs">
            <LuShieldCheck className="size-4" />
          </div>
        </div>

        <h2 className="text-lg font-bold text-slate-800">{profile.name}</h2>
        <p className="text-xs text-slate-500 mt-1 font-medium">{profile.email}</p>
        <span className="mt-2 inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-indigo-50 text-indigo-700 border border-indigo-100">
          دسترسی مدیریت ارشد
        </span>

        <div className="w-full grid grid-cols-2 gap-2 mt-5 pt-5 border-t border-slate-100 text-xs">
          <div className="p-2 rounded-xl bg-slate-50">
            <span className="text-slate-400 block text-[11px]">سطح دسترسی</span>
            <span className="font-semibold text-slate-700 mt-0.5 block">{profile.role}</span>
          </div>
          <div className="p-2 rounded-xl bg-slate-50">
            <span className="text-slate-400 block text-[11px]">وضعیت پنل</span>
            <span className="font-semibold text-emerald-600 mt-0.5 block">فعال</span>
          </div>
        </div>
      </div>

      <AdminSidebarNav navItems={navItems} />

      <div className="bg-linear-to-br from-slate-900 to-indigo-950 rounded-2xl p-5 text-white shadow-xs">
        <div className="flex items-center gap-2 mb-2 text-indigo-300">
          <LuGlobe className="size-4" />
          <span className="text-xs font-bold">بخش کاربری سایت</span>
        </div>
        <p className="text-xs text-slate-300 leading-relaxed">
          جهت مشاهده و رزرو نوبت یا داشبورد کاربر عادی به بخش عمومی بروید.
        </p>
        <Link
          href="/dashboard"
          className="mt-3.5 inline-flex items-center justify-center gap-1.5 w-full py-2 bg-white/10 hover:bg-white/15 text-white rounded-xl text-xs font-bold transition-colors"
        >
          <span>داشبورد کاربری</span>
          <LuArrowLeft className="size-4" />
        </Link>
      </div>
    </aside>
  );
};

"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LuCalendar,
  LuBookmark,
  LuFileText,
  LuUser,
  LuHeadphones,
  LuLayoutDashboard,
  LuLogOut,
} from "react-icons/lu";
import { DEFAULT_USER_DASHBOARD_NAV_ITEMS } from "../../../constants";
import type {
  UserDashboardNavId,
  UserDashboardNavItem,
  UserDashboardSidebarNavProps,
} from "@/types";

const NAV_ICONS: Record<UserDashboardNavId, React.ComponentType<{ className?: string }>> = {
  overview: LuLayoutDashboard,
  appointments: LuCalendar,
  favorites: LuBookmark,
  "medical-records": LuFileText,
  profile: LuUser,
  support: LuHeadphones,
};

export const UserDashboardSidebarNav = ({
  navItems = DEFAULT_USER_DASHBOARD_NAV_ITEMS,
  onItemClick,
  className,
}: UserDashboardSidebarNavProps) => {
  const pathname = usePathname();

  return (
    <nav className={`bg-white rounded-2xl p-3 border border-slate-100 shadow-xs flex flex-col gap-1 ${className ?? ""}`}>
      {navItems.map((item: UserDashboardNavItem) => {
        const Icon = NAV_ICONS[item.id] ?? LuLayoutDashboard;
        const isActive =
          item.href === "/dashboard"
            ? pathname === "/dashboard"
            : pathname.startsWith(item.href);

        return (
          <Link
            key={item.id}
            href={item.href}
            onClick={onItemClick}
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
  );
};

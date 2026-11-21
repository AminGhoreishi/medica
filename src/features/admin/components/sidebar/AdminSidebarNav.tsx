"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LuLayoutDashboard,
  LuClipboardCheck,
  LuStethoscope,
  LuUsers,
  LuCalendar,
} from "react-icons/lu";
import { cn } from "@/lib/utils";
import { DEFAULT_ADMIN_NAV_ITEMS } from "../../constants";
import type { AdminNavId, AdminNavItem, AdminSidebarNavProps } from "@/types";

const NAV_ICONS: Record<AdminNavId, React.ComponentType<{ className?: string }>> = {
  overview: LuLayoutDashboard,
  "doctor-applications": LuClipboardCheck,
  doctors: LuStethoscope,
  users: LuUsers,
  appointments: LuCalendar,
};

export const AdminSidebarNav = ({
  navItems = DEFAULT_ADMIN_NAV_ITEMS,
  onItemClick,
  className,
}: AdminSidebarNavProps) => {
  const pathname = usePathname();

  return (
    <nav
      className={cn(
        "bg-white rounded-2xl p-3 border border-slate-100 shadow-xs flex flex-col gap-1",
        className
      )}
    >
      {navItems.map((item: AdminNavItem) => {
        const Icon = NAV_ICONS[item.id] ?? LuLayoutDashboard;
        const isActive =
          item.href === "/admin"
            ? pathname === "/admin"
            : pathname.startsWith(item.href);

        return (
          <Link
            key={item.id}
            href={item.href}
            onClick={onItemClick}
            className={cn(
              "flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-semibold transition-all duration-150",
              isActive
                ? "bg-[#0096a6] text-white shadow-xs"
                : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
            )}
          >
            <div className="flex items-center gap-2.5">
              <Icon
                className={cn(
                  "size-4 shrink-0",
                  isActive ? "text-white" : "text-slate-400"
                )}
              />
              <span>{item.label}</span>
            </div>
            {Boolean(item.badgeCount && item.badgeCount > 0) && (
              <span
                className={cn(
                  "text-[10px] font-bold px-2 py-0.5 rounded-full",
                  isActive ? "bg-white/20 text-white" : "bg-cyan-50 text-[#0096a6]"
                )}
              >
                {item.badgeCount}
              </span>
            )}
          </Link>
        );
      })}
    </nav>
  );
};

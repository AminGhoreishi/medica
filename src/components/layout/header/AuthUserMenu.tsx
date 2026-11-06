"use client";

import Link from "next/link";
import { signOut } from "next-auth/react";
import {
  LuUser,
  LuChevronDown,
  LuLayoutDashboard,
  LuCalendarDays,
  LuLogOut,
  LuShieldCheck,
} from "react-icons/lu";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui";
import type { AuthUserMenuProps } from "@/types";

export const AuthUserMenu = ({ user, className, onClick }: AuthUserMenuProps) => {
  const isDoctor = user.role === "doctor";
  const isAdmin = user.role === "admin";
  const panelHref = isDoctor ? "/doctor-dashboard" : isAdmin ? "/admin" : "/dashboard";
  const panelLabel = isDoctor ? "پنل پزشک" : isAdmin ? "پنل ادمین" : "پنل کاربری";
  const appointmentsHref = isDoctor ? "/doctor-dashboard" : "/dashboard";

  const handleSignOut = async () => {
    onClick?.();
    await signOut({ callbackUrl: "/login" });
  };

  return (
    <DropdownMenu dir="rtl">
      <DropdownMenuTrigger asChild>
        <button
          type="button"
          className={`inline-flex items-center gap-2 px-3.5 py-2 text-sm font-medium text-white bg-[#0096a6] hover:bg-[#008391] rounded-xl active:scale-98 transition-all duration-200 cursor-pointer shadow-xs ${
            className ?? ""
          }`}
        >
          <LuUser className="w-4 h-4 shrink-0" />
          <span className="max-w-[120px] truncate">{user.name || "حساب کاربری"}</span>
          <LuChevronDown className="w-3.5 h-3.5 shrink-0 opacity-80" />
        </button>
      </DropdownMenuTrigger>

      <DropdownMenuContent align="end" className="w-56 p-2 rounded-2xl shadow-xl">
        <div className="px-3 py-2 flex flex-col gap-0.5 border-b border-slate-100">
          <span className="font-bold text-sm text-slate-800 truncate">{user.name || "کاربر"}</span>
          <span className="text-xs text-slate-400 truncate">
            {user.email || (isDoctor ? "پزشک" : isAdmin ? "ادمین" : "کاربر")}
          </span>
        </div>

        <div className="flex flex-col gap-1 pt-1.5">
          <DropdownMenuItem asChild>
            <Link
              href={panelHref}
              onClick={onClick}
              className="flex items-center gap-2.5 text-slate-700 hover:text-slate-900 cursor-pointer"
            >
              {isAdmin ? (
                <LuShieldCheck className="w-4 h-4 text-purple-600 shrink-0" />
              ) : (
                <LuLayoutDashboard className="w-4 h-4 text-[#0096a6] shrink-0" />
              )}
              <span>{panelLabel}</span>
            </Link>
          </DropdownMenuItem>

          <DropdownMenuItem asChild>
            <Link
              href={appointmentsHref}
              onClick={onClick}
              className="flex items-center gap-2.5 text-slate-700 hover:text-slate-900 cursor-pointer"
            >
              <LuCalendarDays className="w-4 h-4 text-blue-600 shrink-0" />
              <span>نوبت‌ها</span>
            </Link>
          </DropdownMenuItem>

          <DropdownMenuSeparator />

          <DropdownMenuItem
            onClick={handleSignOut}
            className="flex items-center gap-2.5 text-rose-600 hover:text-rose-700 hover:bg-rose-50 cursor-pointer focus:bg-rose-50 focus:text-rose-700"
          >
            <LuLogOut className="w-4 h-4 shrink-0 text-rose-600" />
            <span>خروج از حساب</span>
          </DropdownMenuItem>
        </div>
      </DropdownMenuContent>
    </DropdownMenu>
  );
};

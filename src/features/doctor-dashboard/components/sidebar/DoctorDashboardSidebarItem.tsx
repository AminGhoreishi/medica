"use client";

import Link from "next/link";
import { signOut } from "next-auth/react";
import {
  LuCalendarDays,
  LuClock,
  LuChartColumnIncreasing,
  LuSettings,
  LuHeadphones,
  LuLogOut,
} from "react-icons/lu";
import type { DoctorDashboardNavIconType, DoctorDashboardSidebarItemProps } from "@/types";

const renderNavIcon = (name: DoctorDashboardNavIconType, className: string) => {
  if (name === "appointments") {
    return <LuCalendarDays className={className} />;
  }

  if (name === "schedule") {
    return <LuClock className={className} />;
  }

  if (name === "financial") {
    return <LuChartColumnIncreasing className={className} />;
  }

  if (name === "profile") {
    return <LuSettings className={className} />;
  }

  if (name === "support") {
    return <LuHeadphones className={className} />;
  }

  if (name === "logout") {
    return <LuLogOut className={className} />;
  }

  return null;
};

export const DoctorDashboardSidebarItem = ({
  item,
  isActive,
  onClick,
}: DoctorDashboardSidebarItemProps) => {
  const baseClasses =
    "group flex items-center gap-3.5 px-4 py-3 rounded-xl text-sm transition-all duration-200 select-none";

  if (isActive) {
    return (
      <Link
        href={item.href}
        onClick={onClick}
        className={`${baseClasses} bg-blue-600 text-white font-semibold shadow-xs`}
      >
        {renderNavIcon(item.iconName, "w-5 h-5 text-white shrink-0")}
        <span className="truncate">{item.label}</span>
      </Link>
    );
  }

  if (item.isDanger) {
    if (item.iconName === "logout") {
      return (
        <button
          type="button"
          onClick={() => {
            onClick?.();
            signOut({ callbackUrl: "/login" });
          }}
          className={`${baseClasses} text-slate-700 hover:text-red-600 hover:bg-red-50 font-medium w-full text-right cursor-pointer`}
        >
          {renderNavIcon(
            item.iconName,
            "w-5 h-5 text-slate-500 group-hover:text-red-500 shrink-0 transition-colors"
          )}
          <span className="truncate">{item.label}</span>
        </button>
      );
    }

    return (
      <Link
        href={item.href}
        onClick={onClick}
        className={`${baseClasses} text-slate-700 hover:text-red-600 hover:bg-red-50 font-medium`}
      >
        {renderNavIcon(
          item.iconName,
          "w-5 h-5 text-slate-500 group-hover:text-red-500 shrink-0 transition-colors"
        )}
        <span className="truncate">{item.label}</span>
      </Link>
    );
  }

  return (
    <Link
      href={item.href}
      onClick={onClick}
      className={`${baseClasses} text-slate-700 hover:text-blue-600 hover:bg-slate-50 font-medium`}
    >
      {renderNavIcon(
        item.iconName,
        "w-5 h-5 text-slate-500 group-hover:text-blue-600 shrink-0 transition-colors"
      )}
      <span className="truncate">{item.label}</span>
    </Link>
  );
};

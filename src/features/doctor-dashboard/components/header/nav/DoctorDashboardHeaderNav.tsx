"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { LuHouse, LuHeadphones, LuSettings, LuBookOpen } from "react-icons/lu";
import type { DoctorDashboardHeaderNavIconType, DoctorDashboardHeaderNavProps } from "@/types";

const renderHeaderNavIcon = (name: DoctorDashboardHeaderNavIconType, className: string) => {
  if (name === "home") {
    return <LuHouse className={className} />;
  }

  if (name === "support") {
    return <LuHeadphones className={className} />;
  }

  if (name === "settings") {
    return <LuSettings className={className} />;
  }

  if (name === "guide") {
    return <LuBookOpen className={className} />;
  }

  return null;
};

export const DoctorDashboardHeaderNav = ({ items, className }: DoctorDashboardHeaderNavProps) => {
  const pathname = usePathname();

  return (
    <nav
      className={`flex items-center gap-6 sm:gap-8 h-full ${className ?? ""}`}
      aria-label="ناوبری بالای پنل"
    >
      {items.map((item) => {
        const isActive =
          item.isActive ||
          (item.href === "/doctor-dashboard"
            ? pathname === "/doctor-dashboard"
            : Boolean(pathname?.startsWith(item.href)));

        return (
          <Link
            key={item.id}
            href={item.href}
            className={`relative flex items-center gap-2 h-full text-sm font-medium transition-colors select-none ${
              isActive
                ? "text-blue-600 font-semibold after:absolute after:bottom-0 after:inset-x-0 after:h-0.75 after:bg-blue-600 after:rounded-t-full"
                : "text-slate-600 hover:text-blue-600"
            }`}
          >
            {renderHeaderNavIcon(
              item.iconName,
              `w-4.5 h-4.5 ${isActive ? "text-blue-600" : "text-slate-500"}`
            )}
            <span>{item.label}</span>
          </Link>
        );
      })}
    </nav>
  );
};

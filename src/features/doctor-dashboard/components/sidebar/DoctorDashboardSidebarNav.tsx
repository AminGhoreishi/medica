"use client";

import { usePathname } from "next/navigation";
import { DoctorDashboardSidebarItem } from "./DoctorDashboardSidebarItem";
import type { DoctorDashboardSidebarNavProps } from "@/types";

export const DoctorDashboardSidebarNav = ({
  items,
  className,
  onItemClick,
}: DoctorDashboardSidebarNavProps) => {
  const pathname = usePathname();

  const mainItems = items.filter((item) => !item.isDanger);
  const dangerItems = items.filter((item) => item.isDanger);

  return (
    <nav className={`flex flex-col gap-1.5 ${className ?? ""}`} aria-label="منوی پنل پزشک">
      <div className="flex flex-col gap-1.5">
        {mainItems.map((item) => {
          const isActive =
            pathname === item.href ||
            (item.href !== "/doctor-dashboard" && Boolean(pathname?.startsWith(item.href)));

          return (
            <DoctorDashboardSidebarItem
              key={item.id}
              item={item}
              isActive={Boolean(isActive)}
              onClick={() => onItemClick?.(item)}
            />
          );
        })}
      </div>

      {dangerItems.length > 0 && (
        <>
          <div className="my-2 border-t border-slate-100" />
          <div className="flex flex-col gap-1.5">
            {dangerItems.map((item) => (
              <DoctorDashboardSidebarItem
                key={item.id}
                item={item}
                isActive={pathname === item.href}
                onClick={() => onItemClick?.(item)}
              />
            ))}
          </div>
        </>
      )}
    </nav>
  );
};

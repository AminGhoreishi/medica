import Link from "next/link";
import { cn } from "@/lib/utils";
import type {
  AdminUsersFilterTabsProps,
  AdminUsersTabItem,
} from "@/types";

export const AdminUsersFilterTabs = ({
  activeFilter,
  counts,
  className,
}: AdminUsersFilterTabsProps) => {
  const tabs: readonly AdminUsersTabItem[] = [
    { id: "all", label: "همه اعضا", count: counts.all },
    { id: "user", label: "بیماران و کاربران", count: counts.user },
    { id: "doctor", label: "پزشکان", count: counts.doctor },
    { id: "admin", label: "مدیران", count: counts.admin },
  ];

  return (
    <div
      className={cn(
        "flex items-center gap-2 overflow-x-auto pb-1 border-b border-slate-100",
        className
      )}
    >
      {tabs.map((tab) => {
        const isActive = activeFilter === tab.id;
        const href =
          tab.id === "all"
            ? "/admin/users"
            : `/admin/users?role=${tab.id}`;

        return (
          <Link
            key={tab.id}
            href={href}
            className={cn(
              "flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition-all duration-150",
              isActive
                ? "bg-[#0096a6] text-white shadow-xs"
                : "bg-white text-slate-600 hover:bg-slate-50 border border-slate-100"
            )}
          >
            <span>{tab.label}</span>
            <span
              className={cn(
                "px-2 py-0.5 rounded-full text-[11px] font-bold font-mono",
                isActive
                  ? "bg-white/20 text-white"
                  : "bg-slate-100 text-slate-600"
              )}
            >
              {tab.count}
            </span>
          </Link>
        );
      })}
    </div>
  );
};

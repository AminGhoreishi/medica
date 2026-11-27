import Link from "next/link";
import { cn } from "@/lib/utils";
import { toPersianDigits } from "@/utils";
import type {
  AdminAppointmentsFilterTabsProps,
  AdminAppointmentsTabItem,
} from "@/types";

export const AdminAppointmentsFilterTabs = ({
  activeFilter,
  counts,
  className,
}: AdminAppointmentsFilterTabsProps) => {
  const tabs: readonly AdminAppointmentsTabItem[] = [
    { id: "all", label: "همه نوبت‌ها", count: counts.all },
    { id: "pending", label: "در انتظار تایید", count: counts.pending },
    { id: "confirmed", label: "تاییدشده", count: counts.confirmed },
    { id: "completed", label: "انجام‌شده", count: counts.completed },
    { id: "cancelled", label: "لغوشده", count: counts.cancelled },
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
            ? "/admin/appointments"
            : `/admin/appointments?status=${tab.id}`;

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
              {toPersianDigits(tab.count)}
            </span>
          </Link>
        );
      })}
    </div>
  );
};

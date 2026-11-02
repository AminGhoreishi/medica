"use client";

import { LuChartColumnIncreasing, LuWallet, LuClock, LuFileText } from "react-icons/lu";
import type {
  DoctorDashboardFinancialStatCardProps,
  DoctorDashboardFinancialStatTheme,
} from "@/types";

const THEME_CLASSES: Record<
  DoctorDashboardFinancialStatTheme,
  {
    container: string;
    badge: string;
    icon: string;
  }
> = {
  blue: {
    container: "bg-[#f0f6ff] border-[#d8e8fc] hover:border-blue-200",
    badge: "bg-[#dbeafe] text-[#2563eb]",
    icon: "text-[#2563eb]",
  },
  emerald: {
    container: "bg-[#effbf5] border-[#d2f3e3] hover:border-emerald-200",
    badge: "bg-[#d1fae5] text-[#059669]",
    icon: "text-[#059669]",
  },
  amber: {
    container: "bg-[#fffaf0] border-[#fee8cd] hover:border-amber-200",
    badge: "bg-[#fef3c7] text-[#d97706]",
    icon: "text-[#d97706]",
  },
  purple: {
    container: "bg-[#f9f6fd] border-[#ede3fa] hover:border-purple-200",
    badge: "bg-[#f3e8ff] text-[#7c3aed]",
    icon: "text-[#7c3aed]",
  },
};

const THEME_ICONS = {
  blue: LuChartColumnIncreasing,
  emerald: LuWallet,
  amber: LuClock,
  purple: LuFileText,
} as const;

export const DoctorDashboardFinancialStatCard = ({
  item,
  onActionClick,
  className,
}: DoctorDashboardFinancialStatCardProps) => {
  const themeConfig = THEME_CLASSES[item.theme];
  const IconComponent = THEME_ICONS[item.theme];

  return (
    <div
      className={`relative flex flex-col items-center justify-between rounded-2xl border p-4 sm:p-5 text-center min-h-[175px] transition-all duration-200 ${
        themeConfig.container
      } ${className ?? ""}`}
    >
      <div className="flex flex-col items-center w-full">
        <div
          className={`flex items-center justify-center w-11 h-11 sm:w-12 sm:h-12 rounded-full mb-3 shrink-0 shadow-xs ${themeConfig.badge}`}
        >
          <IconComponent className={`w-5 h-5 sm:w-6 sm:h-6 ${themeConfig.icon}`} />
        </div>
        <p className="text-xs sm:text-sm font-medium text-slate-700 line-clamp-1">{item.title}</p>
      </div>

      <div className="flex items-center justify-center gap-1.5 my-2">
        <span className="text-base sm:text-lg font-bold text-slate-900 tracking-tight">
          {item.value}
        </span>
        {item.unit && <span className="text-xs font-normal text-slate-600">{item.unit}</span>}
      </div>

      <div className="flex items-center justify-center min-h-[34px] w-full">
        {item.actionLabel ? (
          <button
            type="button"
            onClick={() => onActionClick?.(item)}
            className="w-full max-w-[140px] py-1.5 px-3 bg-emerald-600 hover:bg-emerald-700 active:bg-emerald-800 text-white text-xs font-semibold rounded-xl shadow-xs transition-colors duration-150 cursor-pointer"
          >
            {item.actionLabel}
          </button>
        ) : item.subtitle ? (
          <span className="text-xs font-medium text-slate-500">{item.subtitle}</span>
        ) : null}
      </div>
    </div>
  );
};

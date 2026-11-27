import {
  LuCalendarCheck2,
  LuCircleCheck,
  LuHeart,
  LuFileText,
} from "react-icons/lu";
import type {
  UserDashboardStatItem,
  UserDashboardStatsProps,
  UserDashboardStatVariant,
} from "@/types";

const STAT_ICONS = [
  LuCalendarCheck2,
  LuCircleCheck,
  LuHeart,
  LuFileText,
];

const VARIANT_CLASSES: Record<
  UserDashboardStatVariant,
  { bg: string; text: string; border: string; iconBg: string }
> = {
  cyan: {
    bg: "bg-cyan-50/50",
    text: "text-[#0096a6]",
    border: "border-cyan-100",
    iconBg: "bg-cyan-100 text-[#0096a6]",
  },
  emerald: {
    bg: "bg-emerald-50/50",
    text: "text-emerald-700",
    border: "border-emerald-100",
    iconBg: "bg-emerald-100 text-emerald-600",
  },
  amber: {
    bg: "bg-amber-50/50",
    text: "text-amber-700",
    border: "border-amber-100",
    iconBg: "bg-amber-100 text-amber-600",
  },
  indigo: {
    bg: "bg-indigo-50/50",
    text: "text-indigo-700",
    border: "border-indigo-100",
    iconBg: "bg-indigo-100 text-indigo-600",
  },
};

export const UserDashboardStats = ({ stats, className }: UserDashboardStatsProps) => {
  return (
    <div className={`grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 ${className ?? ""}`}>
      {stats.map((item: UserDashboardStatItem, index: number) => {
        const Icon = STAT_ICONS[index % STAT_ICONS.length] ?? LuCalendarCheck2;
        const style = VARIANT_CLASSES[item.variant] ?? VARIANT_CLASSES.cyan;

        return (
          <div
            key={item.id}
            className={`p-5 rounded-2xl bg-white border ${style.border} shadow-xs flex flex-col justify-between transition-all hover:shadow-md`}
          >
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-semibold text-slate-500">{item.label}</span>
              <div className={`w-9 h-9 rounded-xl flex items-center justify-center ${style.iconBg}`}>
                <Icon className="w-5 h-5" />
              </div>
            </div>

            <div>
              <div className="text-xl font-extrabold text-slate-800 tracking-tight">
                {item.value}
              </div>
              <p className="text-[11px] text-slate-400 mt-1 font-medium">{item.description}</p>
            </div>
          </div>
        );
      })}
    </div>
  );
};

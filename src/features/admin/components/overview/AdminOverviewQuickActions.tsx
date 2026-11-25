import Link from "next/link";
import {
  LuUserCheck,
  LuStethoscope,
  LuUsers,
  LuCalendarCheck,
  LuArrowLeft,
} from "react-icons/lu";
import { cn } from "@/lib/utils";
import type { AdminOverviewQuickActionsProps } from "@/types";

const QUICK_ACTIONS = [
  {
    href: "/admin/doctor-applications",
    title: "بررسی درخواست پزشکان",
    description: "تایید یا رد درخواست‌های عضویت پزشکان جدید",
    icon: LuUserCheck,
  },
  {
    href: "/admin/doctors",
    title: "مدیریت پزشکان",
    description: "مشاهده لیست پزشکان و مدیریت وضعیت تایید",
    icon: LuStethoscope,
  },
  {
    href: "/admin/users",
    title: "مدیریت کاربران",
    description: "مشاهده کاربران سامانه و تغییر سطح دسترسی",
    icon: LuUsers,
  },
  {
    href: "/admin/appointments",
    title: "نظارت بر نوبت‌ها",
    description: "پیگیری وضعیت نوبت‌های ثبت‌شده در سیستم",
    icon: LuCalendarCheck,
  },
] as const;

export const AdminOverviewQuickActions = ({ className }: AdminOverviewQuickActionsProps) => {
  return (
    <div className={cn("grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3", className)}>
      {QUICK_ACTIONS.map((action) => {
        const Icon = action.icon;
        return (
          <Link
            key={action.href}
            href={action.href}
            className="group bg-white rounded-2xl p-4 border border-slate-100 shadow-xs hover:border-indigo-200 transition-all flex items-center justify-between gap-3"
          >
            <div className="flex items-center gap-3 min-w-0">
              <div className="size-10 rounded-xl bg-slate-50 text-indigo-600 flex items-center justify-center shrink-0 group-hover:bg-indigo-50 transition-colors">
                <Icon className="size-5" />
              </div>
              <div className="min-w-0">
                <p className="text-xs font-bold text-slate-800 truncate">{action.title}</p>
                <p className="text-[11px] text-slate-500 mt-0.5 truncate">
                  {action.description}
                </p>
              </div>
            </div>
            <LuArrowLeft className="size-4 text-slate-400 group-hover:text-indigo-600 shrink-0" />
          </Link>
        );
      })}
    </div>
  );
};

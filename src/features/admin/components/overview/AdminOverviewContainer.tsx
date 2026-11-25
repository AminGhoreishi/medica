import { LuShieldCheck } from "react-icons/lu";
import { cn } from "@/lib/utils";
import { toPersianDigits } from "@/utils";
import { getAdminOverviewData } from "../../services";
import { AdminOverviewStatsGrid } from "./AdminOverviewStatsGrid";
import { AdminOverviewRecentApplications } from "./AdminOverviewRecentApplications";
import { AdminOverviewRecentAppointments } from "./AdminOverviewRecentAppointments";
import { AdminOverviewQuickActions } from "./AdminOverviewQuickActions";
import type { AdminOverviewContainerProps } from "@/types";

export const AdminOverviewContainer = async ({ className }: AdminOverviewContainerProps) => {
  const data = await getAdminOverviewData();

  return (
    <div className={cn("flex flex-col gap-6", className)}>
      <div className="bg-linear-to-l from-slate-900 via-indigo-950 to-indigo-900 rounded-2xl p-6 text-white shadow-xs flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/10 text-indigo-200 text-[11px] font-semibold mb-2">
            <LuShieldCheck className="size-3.5" />
            <span>نمای کلی سامانه پزشک‌یاب</span>
          </div>
          <h1 className="text-xl font-extrabold">پیشخوان مدیریت سامانه</h1>
          <p className="text-xs text-slate-300 mt-1">
            گزارش لحظه‌ای کاربران، پزشکان، نوبت‌ها و درخواست‌های در انتظار بررسی
          </p>
        </div>

        <div className="flex items-center gap-3 bg-white/10 rounded-xl px-4 py-3 text-xs shrink-0">
          <div>
            <span className="text-slate-300 block text-[11px]">نوبت‌های تکمیل‌شده</span>
            <span className="font-bold text-base text-white">
              {toPersianDigits(data.counts.completedAppointmentsCount)}
            </span>
          </div>
          <div className="h-8 w-px bg-white/15" />
          <div>
            <span className="text-slate-300 block text-[11px]">نوبت‌های لغوشده</span>
            <span className="font-bold text-base text-rose-300">
              {toPersianDigits(data.counts.cancelledAppointmentsCount)}
            </span>
          </div>
        </div>
      </div>

      <AdminOverviewStatsGrid counts={data.counts} />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <AdminOverviewRecentApplications applications={data.recentApplications} />
        <AdminOverviewRecentAppointments appointments={data.recentAppointments} />
      </div>

      <AdminOverviewQuickActions />
    </div>
  );
};

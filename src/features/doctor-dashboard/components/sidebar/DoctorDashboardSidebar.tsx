import Link from "next/link";
import { LuHeartPulse, LuClock } from "react-icons/lu";
import { DoctorDashboardSidebarNav } from "./DoctorDashboardSidebarNav";
import { DoctorDashboardSupportCard } from "./DoctorDashboardSupportCard";
import {
  DEFAULT_DOCTOR_DASHBOARD_NAV_ITEMS,
  DEFAULT_DOCTOR_DASHBOARD_SUPPORT_INFO,
} from "../../constants";
import type { DoctorDashboardSidebarProps } from "@/types";

export const DoctorDashboardSidebar = ({
  navItems = DEFAULT_DOCTOR_DASHBOARD_NAV_ITEMS,
  supportInfo = DEFAULT_DOCTOR_DASHBOARD_SUPPORT_INFO,
  className,
}: DoctorDashboardSidebarProps) => {
  return (
    <aside
      className={`hidden md:flex w-64 shrink-0 bg-white border-l border-slate-100 flex-col justify-between p-4 sticky top-0 h-screen overflow-y-auto ${
        className ?? ""
      }`}
      aria-label="نوار کناری پنل پزشک"
    >
      <div className="flex flex-col gap-6">
        <div className="flex items-center justify-between pb-4 border-b border-slate-100">
          <Link href="/" className="flex items-center gap-2.5 group">
            <div className="flex items-center justify-center w-9 h-9 rounded-xl bg-blue-50 text-blue-600 group-hover:scale-105 transition-transform">
              <LuHeartPulse className="w-5 h-5" />
            </div>
            <span className="text-lg font-bold text-slate-800">پنل پزشک</span>
          </Link>
          <div
            className="flex items-center justify-center w-8 h-8 rounded-lg bg-slate-50 text-slate-400"
            title="ساعت کاری سیستم"
          >
            <LuClock className="w-4 h-4" />
          </div>
        </div>

        <DoctorDashboardSidebarNav items={navItems} />
      </div>

      <div className="mt-6 pt-4">
        <DoctorDashboardSupportCard supportInfo={supportInfo} />
      </div>
    </aside>
  );
};

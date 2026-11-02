"use client";

import { DoctorDashboardFinancialStatCard } from "./DoctorDashboardFinancialStatCard";
import { DEFAULT_DOCTOR_DASHBOARD_FINANCIAL_STATS } from "../../constants";
import type { DoctorDashboardFinancialStatsProps, DoctorDashboardFinancialStatItem } from "@/types";

export const DoctorDashboardFinancialStats = ({
  stats = DEFAULT_DOCTOR_DASHBOARD_FINANCIAL_STATS,
  onRequestSettlement,
  className,
}: DoctorDashboardFinancialStatsProps) => {
  const handleActionClick = (item: DoctorDashboardFinancialStatItem) => {
    if (item.id === "current-balance") {
      onRequestSettlement?.();
    }
  };

  return (
    <section className={`w-full ${className ?? ""}`} dir="rtl" aria-label="آمار و شاخص‌های مالی">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
        {stats.map((item) => (
          <DoctorDashboardFinancialStatCard
            key={item.id}
            item={item}
            onActionClick={handleActionClick}
          />
        ))}
      </div>
    </section>
  );
};

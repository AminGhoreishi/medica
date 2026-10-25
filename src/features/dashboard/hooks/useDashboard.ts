import type { DashboardSummary, Nullable } from "@/types";

export const useDashboard = (): { data: Nullable<DashboardSummary> } => {
  return {
    data: null,
  };
};

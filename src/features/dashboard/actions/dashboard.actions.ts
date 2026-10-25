import type { ApiResponse, DashboardSummary } from "@/types";

export const fetchDashboardDataAction = async (): Promise<
  ApiResponse<DashboardSummary | null>
> => {
  return {
    data: null,
    success: true,
  };
};

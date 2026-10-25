import type { ApiResponse, DashboardSummary } from "@/types";

export const fetchDashboardSummary = async (): Promise<
  ApiResponse<DashboardSummary | null>
> => {
  return {
    data: null,
    success: true,
  };
};

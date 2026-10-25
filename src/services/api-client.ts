import type { ApiResponse } from "@/types";

export const apiClient = async <T>(
  endpoint: string
): Promise<ApiResponse<T | null>> => {
  void endpoint;
  return {
    data: null,
    success: true,
  };
};

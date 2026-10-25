import type { ApiResponse, AuthResponse, LoginCredentials } from "@/types";

export const loginAction = async (
  credentials: LoginCredentials
): Promise<ApiResponse<AuthResponse | null>> => {
  void credentials;
  return {
    data: null,
    success: true,
  };
};

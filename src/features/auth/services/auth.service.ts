import type { ApiResponse, AuthResponse, LoginCredentials } from "@/types";

export const authenticateUser = async (
  credentials: LoginCredentials
): Promise<ApiResponse<AuthResponse | null>> => {
  void credentials;
  return {
    data: null,
    success: true,
  };
};

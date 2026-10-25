import type { AuthSession } from "@/types";

export const useAuth = (): AuthSession => {
  return {
    user: null,
    token: null,
    isAuthenticated: false,
  };
};

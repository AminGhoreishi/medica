import type { BaseEntity } from "./common.types";

export interface User extends BaseEntity {
  email: string;
  name: string;
  role: string;
}

export interface AuthSession {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
}

export interface LoginCredentials {
  email: string;
  passcode: string;
}

export interface AuthResponse {
  user: User;
  token: string;
}

import type { DefaultSession } from "next-auth";
import type { BaseEntity } from "./common.types";
import type { UseFormRegister, FieldErrors } from "react-hook-form";

export type UserRole = "user" | "doctor" | "admin";

declare module "next-auth" {
  interface Session {
    user: {
      id?: string;
      role?: UserRole;
    } & DefaultSession["user"];
  }

  interface User {
    role?: UserRole;
  }
}

export interface IUser {
  name: string;
  lastName: string;
  phone: string;
  email?: string;
  password: string;
  role: UserRole;
  createdAt?: Date;
  updatedAt?: Date;
}

export interface User extends BaseEntity {
  name: string;
  lastName?: string;
  phone?: string;
  email?: string;
  role: UserRole;
}

export interface RegisterActionResult {
  userId: string;
  phone: string;
  role: UserRole;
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

export type RegisterRole = "doctor" | "patient";

export interface RegisterFormData {
  role?: RegisterRole;
  firstName: string;
  lastName: string;
  phone: string;
  email?: string;
  password: string;
  acceptTerms: boolean;
}

export interface RegisterFormProps {
  className?: string;
}

export interface RegisterRoleToggleProps {
  selectedRole: RegisterRole;
  onRoleChange: (role: RegisterRole) => void;
  className?: string;
}

export interface RegisterFormFieldsProps {
  register: UseFormRegister<RegisterFormData>;
  errors: FieldErrors<RegisterFormData>;
  showPassword: boolean;
  onTogglePassword: () => void;
  className?: string;
}

export interface LoginFormData {
  identifier: string;
  password: string;
}

export interface LoginFormProps {
  className?: string;
}

export interface LoginFormFieldsProps {
  register: UseFormRegister<LoginFormData>;
  errors: FieldErrors<LoginFormData>;
  showPassword: boolean;
  onTogglePassword: () => void;
  className?: string;
}

export interface GoogleAuthButtonProps {
  label?: string;
  className?: string;
}

export interface RateLimitOptions {
  limit: number;
  windowMs: number;
}

export interface RateLimitResult {
  isAllowed: boolean;
  remaining: number;
  retryAfterSeconds: number;
}

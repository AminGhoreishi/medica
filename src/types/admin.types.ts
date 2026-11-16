import type { BaseComponentProps } from "./common.types";

export type AdminNavId =
  | "overview"
  | "doctor-applications"
  | "doctors"
  | "users"
  | "appointments";

export interface AdminNavItem {
  id: AdminNavId;
  label: string;
  href: string;
  badgeCount?: number;
}

export interface AdminProfileSummary {
  name: string;
  email?: string;
  role: string;
  avatarUrl?: string;
}

export interface AdminSidebarProps extends BaseComponentProps {
  profile?: AdminProfileSummary;
  navItems?: readonly AdminNavItem[];
}

export interface AdminSidebarNavProps extends BaseComponentProps {
  navItems?: readonly AdminNavItem[];
}

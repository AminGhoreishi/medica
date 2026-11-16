import type { AdminNavItem, AdminProfileSummary } from "@/types";

export const DEFAULT_ADMIN_NAV_ITEMS: readonly AdminNavItem[] = [
  {
    id: "overview",
    label: "پیشخوان مدیریت",
    href: "/admin",
  },
  {
    id: "doctor-applications",
    label: "درخواست‌های پزشکان",
    href: "/admin/doctor-applications",
  },
  {
    id: "doctors",
    label: "مدیریت پزشکان",
    href: "/admin/doctors",
  },
  {
    id: "users",
    label: "مدیریت کاربران",
    href: "/admin/users",
  },
  {
    id: "appointments",
    label: "مدیریت نوبت‌ها",
    href: "/admin/appointments",
  },
] as const;

export const DEFAULT_ADMIN_PROFILE: AdminProfileSummary = {
  name: "مدیر ارشد سیستم",
  email: "admin@pezeshkyab.ir",
  role: "مدیر کل سامانه",
};

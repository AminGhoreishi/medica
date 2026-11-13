import type { UserDashboardNavItem } from "@/types";

export const DEFAULT_USER_DASHBOARD_NAV_ITEMS: readonly UserDashboardNavItem[] = [
  {
    id: "overview",
    label: "پیشخوان کاربری",
    href: "/dashboard",
    isActive: true,
  },
  {
    id: "appointments",
    label: "نوبت‌های من",
    href: "/dashboard#appointments",
  },
  {
    id: "favorites",
    label: "پزشکان نشان‌شده",
    href: "/dashboard#favorites",
  },
  {
    id: "medical-records",
    label: "پرونده و نسخه‌ها",
    href: "/dashboard#records",
  },
  {
    id: "profile",
    label: "اطلاعات حساب کاربری",
    href: "/dashboard#profile",
  },
  {
    id: "support",
    label: "پشتیبانی و راهنما",
    href: "/contact",
  },
];

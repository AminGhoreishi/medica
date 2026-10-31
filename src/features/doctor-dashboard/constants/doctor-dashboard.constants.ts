import type { DoctorDashboardNavItem, DoctorDashboardSupportInfo } from "@/types";

export const DEFAULT_DOCTOR_DASHBOARD_NAV_ITEMS: readonly DoctorDashboardNavItem[] = [
  {
    id: "appointments",
    label: "نوبت‌ها",
    href: "/doctor-dashboard",
    iconName: "appointments",
  },
  {
    id: "financial",
    label: "گزارش مالی",
    href: "/doctor-dashboard/financial",
    iconName: "financial",
  },
  {
    id: "profile",
    label: "تنظیمات پروفایل",
    href: "/doctor-dashboard/profile",
    iconName: "profile",
  },
  {
    id: "support",
    label: "پشتیبانی",
    href: "/doctor-dashboard/support",
    iconName: "support",
  },
  {
    id: "logout",
    label: "خروج از حساب",
    href: "/login",
    iconName: "logout",
    isDanger: true,
  },
];

export const DEFAULT_DOCTOR_DASHBOARD_SUPPORT_INFO: DoctorDashboardSupportInfo = {
  title: "پشتیبانی آنلاین",
  workingHoursText: "پاسخگویی از ۸ صبح تا ۱۰ شب",
  buttonText: "تماس پشتیبانی",
  phoneNumber: "02191000000",
};


import type {
  DoctorDashboardNavItem,
  DoctorDashboardSupportInfo,
  DoctorDashboardUser,
  DoctorDashboardHeaderNavItem,
  DoctorDashboardProfileBannerData,
  DoctorDashboardFinancialStatItem,
} from "@/types";

export const DEFAULT_DOCTOR_DASHBOARD_NAV_ITEMS: readonly DoctorDashboardNavItem[] = [
  {
    id: "appointments",
    label: "نوبت‌ها",
    href: "/doctor-dashboard",
    iconName: "appointments",
  },
  {
    id: "schedule",
    label: "برنامه کاری و زمان‌بندی",
    href: "/doctor-dashboard/schedule",
    iconName: "schedule",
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

export const DEFAULT_DOCTOR_DASHBOARD_USER: DoctorDashboardUser = {
  name: "دکتر امیرحسین فروزان",
  title: "متخصص قلب و عروق",
  avatarUrl: "/images/doctor-rezaei.jpg",
  unreadNotificationsCount: 2,
};

export const DEFAULT_DOCTOR_DASHBOARD_HEADER_NAV_ITEMS: readonly DoctorDashboardHeaderNavItem[] = [
  {
    id: "home",
    label: "خانه",
    href: "/doctor-dashboard",
    iconName: "home",
    isActive: true,
  },
  {
    id: "support",
    label: "پشتیبانی",
    href: "/doctor-dashboard/support",
    iconName: "support",
  },
  {
    id: "settings",
    label: "تنظیمات",
    href: "/doctor-dashboard/settings",
    iconName: "settings",
  },
  {
    id: "guide",
    label: "راهنما",
    href: "/doctor-dashboard/guide",
    iconName: "guide",
  },
];

export const DEFAULT_DOCTOR_DASHBOARD_PROFILE_BANNER_DATA: DoctorDashboardProfileBannerData = {
  name: "دکتر امیرحسین فروزان",
  specialty: "روانشناس، مغز و اعصاب",
  isVerified: true,
  rating: 4.5,
  reviewsCount: 248,
  profileSlug: "amirhossein-forouzan",
  avatarUrl: "/images/doctor-rezaei.jpg",
  isAcceptingAppointments: true,
};

export const DEFAULT_DOCTOR_DASHBOARD_FINANCIAL_STATS: readonly DoctorDashboardFinancialStatItem[] =
  [
    {
      id: "total-revenue",
      title: "درآمد کل",
      value: "۴,۵۰۰,۰۰۰",
      unit: "تومان",
      theme: "blue",
    },
    {
      id: "current-balance",
      title: "موجودی فعلی (تسویه نشده)",
      value: "۴۵۰,۰۰۰",
      unit: "تومان",
      actionLabel: "ثبت درخواست تسویه",
      theme: "emerald",
    },
    {
      id: "pending-balance",
      title: "موجودی در انتظار تسویه",
      value: "۴۵۰,۰۰۰",
      unit: "تومان",
      theme: "amber",
    },
    {
      id: "last-settlement",
      title: "آخرین تسویه حساب",
      value: "—",
      subtitle: "تاریخ: ۱۴۰۴/۰۷/۰۱",
      theme: "purple",
    },
  ];

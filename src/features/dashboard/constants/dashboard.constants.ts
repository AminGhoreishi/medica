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
    href: "/dashboard/bookmarks",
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

export const BECOME_DOCTOR_SPECIALTY_OPTIONS: readonly { id: string; name: string }[] = [
  { id: "cardiology", name: "متخصص بیماری‌های قلب و عروق" },
  { id: "neurology", name: "متخصص مغز و اعصاب (نورولوژی)" },
  { id: "pediatrics", name: "متخصص بیماری‌های کودکان و نوزادان" },
  { id: "dermatology", name: "متخصص پوست، مو و زیبایی" },
  { id: "internal", name: "متخصص بیماری‌های داخلی" },
  { id: "psychology", name: "متخصص اعصاب و روان (روانپزشکی)" },
  { id: "orthopedics", name: "متخصص جراحی استخوان و مفاصل (ارتوپدی)" },
  { id: "gastroenterology", name: "فوق تخصص گوارش و کبد بالغین" },
  { id: "pulmonology", name: "متخصص بیماری‌های ریه و دستگاه تنفسی" },
  { id: "more", name: "سایر تخصص‌های پزشکی و جراحی" },
];

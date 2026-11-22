import type { NotFoundQuickLink } from "@/types";

export const NOT_FOUND_QUICK_LINKS: readonly NotFoundQuickLink[] = [
  {
    id: "doctors",
    title: "جستجوی پزشکان",
    href: "/doctors",
    description: "مشاهده لیست پزشکان متخصص و دریافت آنلاین نوبت",
  },
  {
    id: "specialties",
    title: "تخصص‌های پزشکی",
    href: "/specialties",
    description: "مرور دسته‌بندی تخصص‌ها از قلب، پوست تا مغز و اعصاب",
  },
  {
    id: "contact",
    title: "تماس و پشتیبانی",
    href: "/contact",
    description: "راهنمایی، پیگیری نوبت‌ها و ارتباط با تیم پشتیبانی",
  },
];

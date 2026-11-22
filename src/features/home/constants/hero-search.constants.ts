import type { SearchOption } from "@/types";

export const CITY_OPTIONS: readonly SearchOption[] = [
  { label: "همه شهرها", value: "all" },
  { label: "تهران", value: "tehran" },
  { label: "مشهد", value: "mashhad" },
  { label: "اصفهان", value: "isfahan" },
  { label: "شیراز", value: "shiraz" },
  { label: "تبریز", value: "tabriz" },
];

export const SPECIALTY_OPTIONS: readonly SearchOption[] = [
  { label: "همه تخصص‌ها", value: "all" },
  { label: "قلب و عروق", value: "cardiology" },
  { label: "پوست، مو و زیبایی", value: "dermatology" },
  { label: "داخلی", value: "internal" },
  { label: "دندانپزشکی", value: "dentistry" },
  { label: "زنان و زایمان", value: "gynecology" },
  { label: "ارتوپدی", value: "orthopedics" },
];

export const INSURANCE_OPTIONS: readonly SearchOption[] = [
  { label: "همه بیمه‌ها", value: "all" },
  { label: "تأمین اجتماعی", value: "tamin" },
  { label: "بیمه سلامت", value: "salamat" },
  { label: "نیروهای مسلح", value: "armed-forces" },
  { label: "بیمه ایران", value: "iran" },
  { label: "بیمه دی", value: "day" },
];

import type {
  ContactFaqItem,
  ContactInfoItem,
  ContactSubjectOption,
} from "@/types";

export const CONTACT_INFO_ITEMS: readonly ContactInfoItem[] = [
  {
    id: "phone",
    title: "تلفن پشتیبانی ۲۴ ساعته",
    description: "پاسخگویی به سوالات بیماران و پیگیری نوبت‌ها",
    value: "۰۲۱-۹۱۰۲۳۴۵۶",
    href: "tel:02191023456",
    iconType: "phone",
  },
  {
    id: "mail",
    title: "ایمیل پشتیبانی و اداری",
    description: "ارسال پیشنهادات، مدارک و مکاتبات رسمی",
    value: "support@pezeshkyab.ir",
    href: "mailto:support@pezeshkyab.ir",
    iconType: "mail",
  },
  {
    id: "address",
    title: "دفتر مرکزی",
    description: "مراجعه حضوری با هماهنگی قبلی",
    value: "تهران، میدان ونک، خیابان ملاصدرا، پلاک ۲۴، طبقه ۳",
    iconType: "map-pin",
  },
  {
    id: "hours",
    title: "ساعات پاسخگویی اداری",
    description: "شنبه تا چهارشنبه ۹ الی ۱۸ | پنج‌شنبه‌ها ۹ الی ۱۳",
    value: "پشتیبانی آنلاین: همه‌روزه ۲۴ ساعته",
    iconType: "clock",
  },
];

export const CONTACT_SUBJECT_OPTIONS: readonly ContactSubjectOption[] = [
  { id: "appointment", label: "پشتیبانی نوبت‌دهی و ویزیت" },
  { id: "doctor-partnership", label: "همکاری و عضویت پزشکان" },
  { id: "billing", label: "امور مالی و استرداد وجه" },
  { id: "feedback", label: "انتقادات و پیشنهادات" },
  { id: "other", label: "سایر موضوعات" },
];

export const CONTACT_FAQ_ITEMS: readonly ContactFaqItem[] = [
  {
    id: "faq-1",
    question: "چگونه می‌توانم نوبت ویزیت خود را لغو یا جابجا کنم؟",
    answer:
      "شما می‌توانید با ورود به پیشخوان کاربری خود در بخش «نوبت‌های من»، نوبت مد نظر را پیدا کرده و حداقل تا ۲ ساعت قبل از زمان ویزیت، نسبت به لغو یا هماهنگی زمان جدید اقدام نمایید.",
  },
  {
    id: "faq-2",
    question: "در صورت لغو نوبت، هزینه پرداخت‌شده چگونه بازگردانده می‌شود؟",
    answer:
      "مبلغ پرداختی ظرف ۲۴ الی ۷۲ ساعت کاری پس از ثبت درخواست لغو، به شماره شبا یا کارت بانکی پرداخت‌کننده بازگردانده خواهد شد.",
  },
  {
    id: "faq-3",
    question: "پزشکان چگونه می‌توانند در پزشک‌یاب شروع به نوبت‌دهی کنند؟",
    answer:
      "پزشکان محترم می‌توانند از طریق بخش «عضویت پزشکان» در حساب کاربری خود، شماره نظام پزشکی و مدارک مطب را ارسال فرمایند. پس از اعتبارسنجی مدارک، پنل اختصاصی مدیریت نوبت‌ها فعال می‌گردد.",
  },
  {
    id: "faq-4",
    question: "آیا در روزهای تعطیل هم پشتیبانی فعال است؟",
    answer:
      "بله، تیم پشتیبانی آنلاین پزشک‌یاب در تمامی ایام هفته و روزهای تعطیل به صورت ۲۴ ساعته از طریق تیکت و پیام‌رسان‌ها پاسخگوی مشکلات شما خواهد بود.",
  },
];

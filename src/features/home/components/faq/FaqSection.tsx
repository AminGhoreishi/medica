import Link from "next/link";
import { LuArrowLeft } from "react-icons/lu";
import { FaqAccordion } from "./FaqAccordion";
import type { FaqItem } from "@/types";

const RIGHT_FAQ_ITEMS: readonly FaqItem[] = [
  {
    id: "faq-1",
    question: "چگونه می‌توانم نوبت ویزیت آنلاین بگیرم؟",
    answer:
      "شما می‌توانید با جستجوی تخصص یا نام پزشک مورد نظر، زمان مناسب را انتخاب کرده و هزینه ویزیت را به صورت اینترنتی پرداخت نمایید تا نوبت شما بلافاصله تایید و ثبت شود.",
  },
  {
    id: "faq-2",
    question: "هزینه ویزیت پزشکان مختلف چقدر است؟",
    answer:
      "هزینه ویزیت هر پزشک بر اساس تعرفه رسمی مصوب وزارت بهداشت و تخصص پزشک تعیین شده و در صفحه پروفایل پزشک به طور کامل و شفاف نمایش داده می‌شود.",
  },
];

const LEFT_FAQ_ITEMS: readonly FaqItem[] = [
  {
    id: "faq-3",
    question: "چگونه می‌توانم نوبت خود را لغو کنم؟",
    answer:
      "با ورود به پنل کاربری و بخش «نوبت‌های من»، می‌توانید تا ۲۴ ساعت قبل از موعد ویزیت، نوبت خود را به آسانی لغو کرده و هزینه پرداخت‌شده را دریافت نمایید.",
  },
  {
    id: "faq-4",
    question: "آیا امکان رزرو نوبت بدون ثبت‌نام وجود دارد؟",
    answer:
      "خیر، برای پیگیری وضعیت نوبت، ارسال پیامک‌های یادآوری زمان ویزیت و دسترسی به پرونده سلامت، ثبت‌نام اولیه با شماره تلفن همراه الزامی است.",
  },
  {
    id: "faq-5",
    question: "چگونه بهترین پزشک را انتخاب کنم؟",
    answer:
      "شما می‌توانید با استفاده از فیلترهای هوشمند جستجو، مشاهده امتیاز بیماران، مطالعه نظرات تاییدشده مراجعان قبلی و بررسی سوابق تخصصی، مناسب‌ترین پزشک را انتخاب کنید.",
  },
];

export const FaqSection = () => {
  return (
    <section className="py-12 sm:py-16 overflow-hidden" dir="rtl">
      <div className="container mx-auto">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8 sm:mb-10">
          <div className="text-right">
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-800 font-morabba">
              سوالات متداول
            </h2>
            <p className="text-slate-400 text-xs sm:text-sm font-dana mt-1.5 font-medium">
              پاسخ به سوالات رایج کاربران درباره نوبت‌دهی و خدمات پزشکان
            </p>
          </div>

          <Link
            href="/faq"
            className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-[#0096a6] hover:text-[#007a87] transition-colors self-start sm:self-auto group"
          >
            <span>مشاهده همه سوالات</span>
            <LuArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 lg:gap-6 items-start">
          <FaqAccordion items={RIGHT_FAQ_ITEMS} />
          <FaqAccordion items={LEFT_FAQ_ITEMS} />
        </div>
      </div>
    </section>
  );
};

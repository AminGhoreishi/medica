import Image from "next/image";
import { LuCalendarCheck } from "react-icons/lu";
import type { BookingStepItem } from "@/types";

const BOOKING_STEPS: readonly BookingStepItem[] = [
  {
    stepNumber: "۱",
    title: "انتخاب پزشک",
    description: "پزشک مورد نظر خود را جستجو کنید.",
    badgeColorClass: "bg-[#0284c7]",
  },
  {
    stepNumber: "۲",
    title: "انتخاب زمان",
    description: "از بین زمان‌های خالی، وقت مناسب را انتخاب کنید.",
    badgeColorClass: "bg-[#38bdf8]",
  },
  {
    stepNumber: "۳",
    title: "تأیید نوبت",
    description: "اطلاعات خود را بررسی و نوبت را تأیید کنید.",
    badgeColorClass: "bg-[#0284c7]",
  },
  {
    stepNumber: "۴",
    title: "دریافت یادآوری",
    description: "از طریق پیامک و اعلان، یادآوری دریافت کنید.",
    badgeColorClass: "bg-[#38bdf8]",
  },
];

export const BookingStepsSection = () => {
  return (
    <section className="w-full py-12 lg:py-20" dir="rtl">
      <div className="container mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <div className="lg:col-span-7 flex flex-col items-start text-right gap-6">
            <div className="flex flex-col gap-3">
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-[#163a50] tracking-tight font-morabba">
                نوبت ویزیت خود را آنلاین
              </h2>
              <p className="text-slate-500 text-sm sm:text-base leading-relaxed max-w-xl">
                با چند کلیک ساده، نوبت خود را رزرو کنید و در زمان و مکان مناسب
                خدمات پزشکی مورد نیاز خود را دریافت کنید.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 w-full mt-2">
              {BOOKING_STEPS.map((step) => (
                <div
                  key={step.stepNumber}
                  className="bg-white border border-slate-200/80 rounded-2xl p-5 sm:p-6 flex flex-col items-start text-right gap-2.5 shadow-xs hover:shadow-md hover:border-[#0284c7]/40 transition-all duration-200"
                >
                  <div
                    className={`w-9 h-9 rounded-full ${step.badgeColorClass} text-white font-bold text-sm flex items-center justify-center shrink-0 shadow-xs`}
                  >
                    {step.stepNumber}
                  </div>
                  <h3 className="text-base sm:text-lg font-bold text-[#163a50]">
                    {step.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-400 font-medium leading-normal">
                    {step.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5 relative flex justify-center lg:justify-start">
            <div className="relative w-full max-w-[460px] aspect-[3/4] rounded-3xl overflow-hidden shadow-xl border border-slate-100">
              <Image
                src="/images/booking-steps-doctor.jpg"
                alt="رزرو آنلاین نوبت پزشک"
                fill
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 460px"
                className="object-cover object-center"
              />

              <div className="absolute top-1/2 -translate-y-1/2 left-5 bg-white/95 backdrop-blur-md rounded-2xl p-4 shadow-xl border border-slate-100/90 flex flex-col items-center text-center gap-2 z-10 animate-in fade-in duration-300">
                <div className="flex items-center justify-center w-12 h-12 rounded-xl text-[#0284c7]">
                  <LuCalendarCheck className="w-8 h-8 stroke-[1.8]" />
                </div>
                <div className="flex flex-col gap-0.5">
                  <span className="text-sm font-bold text-slate-800">
                    نوبت آنلاین
                  </span>
                  <span className="text-[11px] text-slate-400 font-medium">
                    سریع ، آسان ، مطمئن
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

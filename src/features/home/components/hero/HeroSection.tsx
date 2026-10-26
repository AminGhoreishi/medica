import Image from "next/image";
import { FaCircleCheck } from "react-icons/fa6";
import { LuCalendarCheck } from "react-icons/lu";
import { HeroSearchBar } from "./HeroSearchBar";
import type { HeroFeatureItem } from "@/types";

const HERO_FEATURES: readonly HeroFeatureItem[] = [
  { id: "1", title: "پزشکان معتبر و مجرب" },
  { id: "2", title: "نوبت‌دهی سریع و آسان" },
  { id: "3", title: "پشتیبانی ۲۴ ساعته" },
];

export const HeroSection = () => {
  return (
    <section className="w-full py-10 lg:py-16 overflow-hidden" dir="rtl">
      <div className="container mx-auto flex flex-col gap-10 lg:gap-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
          <div className="lg:col-span-7 flex flex-col items-start text-right gap-5">
            <div className="inline-flex items-center px-4 py-1.5 rounded-full bg-sky-100/80 text-[#0284c7] text-xs sm:text-sm font-semibold tracking-wide">
              نوبت‌دهی آنلاین به پزشکان و مراکز درمانی
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-[42px] xl:text-5xl font-black text-[#163a50] leading-[1.3] lg:leading-[1.25]">
              نوبت ویزیت خود را آنلاین
              <br />
              و در کمتر از چند دقیقه رزرو کنید
            </h1>

            <p className="text-slate-500 text-sm sm:text-base leading-relaxed lg:leading-loose max-w-xl">
              با دسترسی به بهترین پزشکان متخصص در سراسر کشور، می‌توانید به راحتی نوبت خود را رزرو کرده و از خدمات پزشکی با کیفیت بهره‌مند شوید.
            </p>

            <div className="flex flex-wrap items-center gap-6 sm:gap-8 pt-4">
              {HERO_FEATURES.map((feature) => (
                <div key={feature.id} className="flex items-center gap-2">
                  <FaCircleCheck className="w-4 h-4 sm:w-5 sm:h-5 text-[#0096a6] shrink-0" />
                  <span className="text-xs sm:text-sm font-medium text-slate-700">
                    {feature.title}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5 relative flex justify-center lg:justify-end">
            <div className="relative w-full max-w-[520px] aspect-[4/3] rounded-3xl overflow-hidden shadow-xl border border-slate-100">
              <Image
                src="/images/doctor-hero.jpg"
                alt="دکتر متخصص پزشک‌یاب"
                fill
                priority
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 520px"
                className="object-cover object-center"
              />

              <div className="absolute bottom-5 left-5 bg-white/95 backdrop-blur-md rounded-2xl p-3 sm:p-4 shadow-xl border border-slate-100/80 flex items-center gap-3 z-10 animate-in fade-in duration-300">
                <div className="flex items-center justify-center w-11 h-11 rounded-xl bg-cyan-50 text-[#0096a6] shrink-0">
                  <LuCalendarCheck className="w-6 h-6" />
                </div>
                <div className="flex flex-col text-right">
                  <span className="text-xs sm:text-sm font-bold text-slate-800">
                    نوبت‌دهی آسان
                  </span>
                  <span className="text-[11px] sm:text-xs text-slate-400 font-medium">
                    در کمتر از ۲ دقیقه
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <HeroSearchBar />
      </div>
    </section>
  );
};

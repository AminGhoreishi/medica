import { FaStar } from "react-icons/fa6";
import type { StatItem } from "@/types";

const STATS_DATA: readonly StatItem[] = [
  {
    id: "centers",
    value: "+۱۲۰",
    label: "مرکز درمانی فعال",
  },
  {
    id: "doctors",
    value: "+۳۰۰",
    label: "پزشک متخصص",
  },
  {
    id: "appointments",
    value: "+۵۰,۰۰۰",
    label: "نوبت‌های موفق",
  },
  {
    id: "rating",
    value: "٪۴.۸",
    label: "میانگین امتیاز کاربران",
    hasStars: true,
  },
];

export const StatsSection = () => {
  return (
    <section className="py-4 sm:py-6" dir="rtl">
      <div className="container mx-auto">
        <div className="w-full bg-[#0e3b54] rounded-2xl sm:rounded-3xl py-6 px-4 sm:px-8 shadow-md border border-white/10">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-y-6 md:gap-y-0">
            {STATS_DATA.map((stat, index) => (
              <div
                key={stat.id}
                className={`flex flex-col items-center justify-center text-center px-2 sm:px-4 ${
                  index < STATS_DATA.length - 1
                    ? "md:border-l md:border-white/15"
                    : ""
                }`}
              >
                <span className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white font-dana tracking-tight">
                  {stat.value}
                </span>

                {stat.hasStars ? (
                  <div className="flex items-center gap-0.5 my-2">
                    <FaStar className="w-2.5 h-2.5 text-white/90 fill-white" />
                    <FaStar className="w-2.5 h-2.5 text-white/90 fill-white" />
                    <FaStar className="w-2.5 h-2.5 text-white/90 fill-white" />
                    <FaStar className="w-2.5 h-2.5 text-white/90 fill-white" />
                    <FaStar className="w-2.5 h-2.5 text-white/90 fill-white" />
                  </div>
                ) : (
                  <div className="w-1.5 h-1.5 rotate-45 bg-[#38bdf8] my-2.5 shadow-xs" />
                )}

                <span className="text-xs sm:text-[13px] text-slate-300 font-medium">
                  {stat.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

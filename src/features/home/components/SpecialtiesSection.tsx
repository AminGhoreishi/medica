import Link from "next/link";
import { LuBaby, LuBrain } from "react-icons/lu";
import { FaLungs, FaBone, FaHeartPulse } from "react-icons/fa6";
import { GiStomach } from "react-icons/gi";
import type { SpecialtyDisplayItem } from "@/types";

const SPECIALTY_ITEMS: readonly SpecialtyDisplayItem[] = [
  {
    id: "pediatrics",
    title: "کودکان",
    doctorCount: "بیش از ۱۳۰ پزشک",
    href: "/doctors?specialty=pediatrics",
    bgColorClass: "bg-rose-50",
    textColorClass: "text-rose-500",
    icon: <LuBaby className="w-7 h-7" />,
  },
  {
    id: "pulmonology",
    title: "ریه و تنفسی",
    doctorCount: "بیش از ۱۳۰ پزشک",
    href: "/doctors?specialty=pulmonology",
    bgColorClass: "bg-teal-50",
    textColorClass: "text-teal-600",
    icon: <FaLungs className="w-7 h-7" />,
  },
  {
    id: "orthopedics",
    title: "ارتوپدی",
    doctorCount: "بیش از ۱۴۰ پزشک",
    href: "/doctors?specialty=orthopedics",
    bgColorClass: "bg-purple-50",
    textColorClass: "text-purple-600",
    icon: <FaBone className="w-6 h-6" />,
  },
  {
    id: "gastroenterology",
    title: "گوارش و کبد",
    doctorCount: "بیش از ۱۴۰ پزشک",
    href: "/doctors?specialty=gastroenterology",
    bgColorClass: "bg-amber-50",
    textColorClass: "text-amber-500",
    icon: <GiStomach className="w-7 h-7" />,
  },
  {
    id: "neurology",
    title: "مغز و اعصاب",
    doctorCount: "بیش از ۱۸۰ پزشک",
    href: "/doctors?specialty=neurology",
    bgColorClass: "bg-blue-50",
    textColorClass: "text-blue-500",
    icon: <LuBrain className="w-7 h-7" />,
  },
  {
    id: "cardiology",
    title: "قلب و عروق",
    doctorCount: "بیش از ۲۴۰ پزشک",
    href: "/doctors?specialty=cardiology",
    bgColorClass: "bg-emerald-50",
    textColorClass: "text-emerald-600",
    icon: <FaHeartPulse className="w-7 h-7" />,
  },
];

export const SpecialtiesSection = () => {
  return (
    <section className="w-full py-12 lg:py-16" dir="rtl">
      <div className="container mx-auto">
        <div className="flex flex-col items-center text-center">
          <h2 className="text-2xl sm:text-3xl font-black text-[#163a50] tracking-tight font-morabba">
            تخصص‌های پزشکی
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 font-medium mt-2">
            از میان تخصص‌های مختلف، مورد نظر خود را انتخاب کنید
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 sm:gap-6 mt-10">
          {SPECIALTY_ITEMS.map((item) => (
            <Link
              key={item.id}
              href={item.href}
              className="bg-white border border-slate-200/80 rounded-2xl p-6 flex flex-col items-center text-center gap-3.5 hover:shadow-lg hover:border-[#0096a6] transition-all duration-200 hover:-translate-y-1 group"
            >
              <div
                className={`w-14 h-14 rounded-full flex items-center justify-center transition-transform duration-200 group-hover:scale-110 ${item.bgColorClass} ${item.textColorClass}`}
              >
                {item.icon}
              </div>

              <div className="flex flex-col gap-1">
                <span className="text-sm sm:text-base font-bold text-slate-800 group-hover:text-[#0096a6] transition-colors">
                  {item.title}
                </span>
                <span className="text-xs text-slate-400 font-medium">
                  {item.doctorCount}
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

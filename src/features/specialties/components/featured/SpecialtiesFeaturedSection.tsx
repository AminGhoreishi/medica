import Link from "next/link";
import { LuFlame, LuArrowLeft } from "react-icons/lu";
import { SpecialtyIcon } from "../card/SpecialtyIcon";
import type { SpecialtiesFeaturedSectionProps } from "@/types";

export const SpecialtiesFeaturedSection = ({
  specialties,
}: SpecialtiesFeaturedSectionProps) => {
  if (specialties.length === 0) {
    return null;
  }

  return (
    <section className="w-full flex flex-col gap-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-xl bg-amber-50 text-amber-500 flex items-center justify-center">
            <LuFlame className="w-4 h-4" />
          </div>
          <div>
            <h2 className="text-base sm:text-lg font-bold text-slate-800">
              تخصص‌های پرطرفدار و منتخب
            </h2>
            <p className="text-xs text-slate-400">بیشترین مراجعات و نوبت‌دهی آنلاین</p>
          </div>
        </div>

        <Link
          href="/doctors"
          className="text-xs font-semibold text-[#0096a6] hover:underline flex items-center gap-1"
        >
          <span>مشاهده همه پزشکان</span>
          <LuArrowLeft className="w-3.5 h-3.5" />
        </Link>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 sm:gap-4">
        {specialties.map((item) => (
          <Link
            key={item.id}
            href={`/doctors?specialty=${item.slug}`}
            className="group bg-white border border-slate-200/80 rounded-2xl p-4 flex flex-col items-center text-center gap-2.5 hover:shadow-lg hover:border-[#0096a6] transition-all duration-200 hover:-translate-y-1"
          >
            <div
              className={`w-12 h-12 rounded-xl flex items-center justify-center transition-transform duration-200 group-hover:scale-110 ${item.bgColorClass} ${item.textColorClass}`}
            >
              <SpecialtyIcon iconName={item.iconName} className="w-6 h-6" />
            </div>

            <div className="flex flex-col gap-0.5">
              <span className="text-xs sm:text-sm font-bold text-slate-800 group-hover:text-[#0096a6] transition-colors line-clamp-1">
                {item.title}
              </span>
              <span className="text-[11px] text-slate-400 font-medium font-dana ss02">
                {item.doctorCount}
              </span>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
};

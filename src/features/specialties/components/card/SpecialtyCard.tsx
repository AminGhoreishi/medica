import Link from "next/link";
import { LuArrowLeft, LuSparkles } from "react-icons/lu";
import { SpecialtyIcon } from "./SpecialtyIcon";
import type { SpecialtyCardProps } from "@/types";

export const SpecialtyCard = ({ specialty }: SpecialtyCardProps) => {
  return (
    <Link
      href={`/doctors?specialty=${specialty.slug}`}
      className={`group relative bg-white rounded-2xl border border-slate-200/80 p-5 sm:p-6 flex flex-col justify-between transition-all duration-300 hover:shadow-xl hover:-translate-y-1.5 ${specialty.borderColorClass}`}
    >
      {specialty.isPopular && (
        <span className="absolute top-4 left-4 inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-amber-50 text-amber-600 border border-amber-200/60">
          <LuSparkles className="w-3 h-3" />
          پرمخاطب
        </span>
      )}

      <div>
        <div className="flex items-center gap-4">
          <div
            className={`w-14 h-14 rounded-2xl flex items-center justify-center transition-transform duration-300 group-hover:scale-110 shadow-xs ${specialty.bgColorClass} ${specialty.textColorClass}`}
          >
            <SpecialtyIcon iconName={specialty.iconName} className="w-7 h-7" />
          </div>

          <div className="flex flex-col gap-1">
            <h3 className="text-base sm:text-lg font-bold text-slate-800 group-hover:text-[#0096a6] transition-colors">
              {specialty.title}
            </h3>
            <span className="text-xs font-semibold text-[#0096a6] bg-cyan-50/70 px-2 py-0.5 rounded-md w-fit font-dana ss02">
              {specialty.doctorCount}
            </span>
          </div>
        </div>

        <p className="mt-4 text-xs sm:text-sm text-slate-500 line-clamp-2 leading-relaxed">
          {specialty.description}
        </p>

        <div className="mt-4 flex flex-wrap gap-1.5">
          {specialty.subspecialties.slice(0, 3).map((sub) => (
            <span
              key={sub}
              className="text-[11px] font-medium text-slate-600 bg-slate-100/80 px-2 py-0.5 rounded-md"
            >
              {sub}
            </span>
          ))}
        </div>
      </div>

      <div className="mt-6 pt-3.5 border-t border-slate-100 flex items-center justify-between text-xs font-semibold text-slate-500 group-hover:text-[#0096a6] transition-colors">
        <span>مشاهده پزشکان متخصص</span>
        <div className="w-7 h-7 rounded-full bg-slate-100 flex items-center justify-center text-slate-600 group-hover:bg-[#0096a6] group-hover:text-white transition-all">
          <LuArrowLeft className="w-3.5 h-3.5 group-hover:-translate-x-0.5 transition-transform" />
        </div>
      </div>
    </Link>
  );
};

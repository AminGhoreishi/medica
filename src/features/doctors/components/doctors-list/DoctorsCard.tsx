import Image from "next/image";
import Link from "next/link";
import { FaStar } from "react-icons/fa6";
import { LuMapPin, LuCalendar, LuArrowLeft } from "react-icons/lu";
import type { DoctorsCardProps } from "@/types";

export const DoctorsCard = ({ doctor, className }: DoctorsCardProps) => {
  return (
    <div
      className={`bg-white rounded-3xl p-5 border border-slate-100 shadow-[0_4px_20px_-4px_rgba(0,0,0,0.04)] hover:shadow-[0_10px_30px_-6px_rgba(0,0,0,0.08)] transition-all duration-300 flex flex-col justify-between group ${
        className ?? ""
      }`}
      dir="rtl"
    >
      <div>
        <div className="w-24 h-24 sm:w-28 sm:h-28 mx-auto rounded-2xl overflow-hidden relative shadow-xs border border-slate-100 bg-slate-50 mt-1">
          <Image
            src={doctor.imageUrl}
            alt={doctor.name}
            fill
            sizes="120px"
            className="object-cover object-top transition-transform duration-300 group-hover:scale-105"
          />
        </div>

        <h3 className="text-slate-800 font-bold text-sm sm:text-base text-center mt-3 line-clamp-1">
          {doctor.name}
        </h3>

        <p className="text-[#0096a6] font-semibold text-xs text-center mt-1 line-clamp-1">
          {doctor.specialty}
        </p>

        <div className="flex items-center justify-center gap-1.5 text-xs text-slate-500 mt-2 font-dana">
          <span className="text-slate-400 text-[11px]">
            ({doctor.reviewCount} نظر)
          </span>
          <span className="font-bold text-slate-700">{doctor.rating}</span>
          <FaStar className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />
        </div>

        <div className="mt-4 pt-3 border-t border-slate-100 flex flex-col gap-2 text-xs text-slate-600">
          <div className="flex items-center gap-2 text-slate-500">
            <LuMapPin className="w-4 h-4 text-slate-400 shrink-0" />
            <span className="truncate">{doctor.location}</span>
          </div>

          <div className="flex items-center gap-2 text-emerald-600 font-medium">
            <LuCalendar className="w-4 h-4 shrink-0" />
            <span className="truncate">{doctor.firstAvailableDate}</span>
          </div>
        </div>
      </div>

      <div className="mt-5">
        <Link
          href={`/doctor/${doctor.slug}`}
          className="w-full flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl text-xs sm:text-sm font-semibold text-[#0066cc] bg-blue-50/70 hover:bg-[#0066cc] hover:text-white transition-all duration-200"
        >
          <span>دریافت نوبت</span>
          <LuArrowLeft className="w-4 h-4 shrink-0" />
        </Link>
      </div>
    </div>
  );
};


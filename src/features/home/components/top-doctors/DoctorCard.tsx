"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { FaHeart, FaStar } from "react-icons/fa6";
import { LuMapPin, LuCalendar } from "react-icons/lu";
import type { DoctorCardProps } from "@/types";

export const DoctorCard = ({ doctor }: DoctorCardProps) => {
  const [isFavorite, setIsFavorite] = useState(false);

  return (
    <div className="bg-white rounded-3xl p-5 border border-slate-100 shadow-[0_4px_20px_-4px_rgba(0,0,0,0.05)] hover:shadow-[0_10px_30px_-6px_rgba(0,0,0,0.1)] transition-all duration-300 flex flex-col justify-between relative group h-full">
      <button
        type="button"
        onClick={() => setIsFavorite((prev) => !prev)}
        aria-label="افزودن به علاقه‌مندی‌ها"
        className="absolute top-4 right-4 p-1.5 text-slate-300 hover:text-rose-500 transition-colors cursor-pointer z-10"
      >
        <FaHeart
          className={`w-4 h-4 transition-colors ${
            isFavorite ? "text-rose-500 fill-rose-500" : "text-slate-300"
          }`}
        />
      </button>

      <div>
        <div className="w-28 h-20 sm:w-32 sm:h-22 mx-auto rounded-2xl overflow-hidden relative shadow-xs border border-slate-100 bg-slate-50 mt-1">
          <Image
            src={doctor.imageUrl}
            alt={doctor.name}
            fill
            sizes="130px"
            className="object-cover object-top transition-transform duration-300 group-hover:scale-105"
          />
        </div>

        <h3 className="text-slate-800 font-bold text-sm sm:text-base text-center mt-3 line-clamp-1">
          {doctor.name}
        </h3>

        <p className="text-[#0096a6] font-semibold text-xs text-center mt-1">
          {doctor.specialty}
        </p>

        <div className="flex items-center justify-center gap-1.5 text-xs text-slate-500 mt-2 font-dana">
          <span className="text-slate-400 text-[11px]">({doctor.reviewCount} نظر)</span>
          <span className="font-bold text-slate-700">{doctor.rating}</span>
          <FaStar className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />
        </div>

        <div className="flex items-center justify-center gap-1 text-xs text-slate-500 mt-2.5 font-dana">
          <LuMapPin className="w-3.5 h-3.5 text-[#0096a6] shrink-0" />
          <span className="text-[11px] sm:text-xs text-slate-500 truncate max-w-[170px]">
            {doctor.location}
          </span>
        </div>

        <div className="flex items-center justify-center gap-1 text-xs text-slate-500 mt-1.5 font-dana">
          <LuCalendar className="w-3.5 h-3.5 text-[#0096a6] shrink-0" />
          <span className="text-[11px] sm:text-xs text-slate-500">
            {doctor.firstAvailableDate}
          </span>
        </div>
      </div>

      <Link
        href={doctor.href}
        className="w-full py-2.5 rounded-xl border border-[#0096a6] text-[#0096a6] hover:bg-[#0096a6] hover:text-white font-medium text-xs sm:text-sm transition-all duration-200 text-center mt-5 block"
      >
        نوبت بگیرید
      </Link>
    </div>
  );
};

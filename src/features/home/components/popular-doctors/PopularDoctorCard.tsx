import Image from "next/image";
import Link from "next/link";
import { FaStar } from "react-icons/fa6";
import { LuMapPin } from "react-icons/lu";
import type { PopularDoctorCardProps } from "@/types";

export const PopularDoctorCard = ({ doctor }: PopularDoctorCardProps) => {
  return (
    <div className="bg-white rounded-3xl p-4 border border-slate-100 shadow-[0_4px_20px_-4px_rgba(0,0,0,0.05)] hover:shadow-[0_10px_30px_-6px_rgba(0,0,0,0.1)] transition-all duration-300 flex flex-col justify-between group h-full">
      <div>
        <div className="w-full aspect-[4/3] rounded-2xl overflow-hidden relative shadow-xs bg-slate-100">
          <Image
            src={doctor.imageUrl}
            alt={doctor.name}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 33vw, 25vw"
            className="object-cover object-top transition-transform duration-300 group-hover:scale-105"
          />

          <div className="absolute top-2.5 right-2.5 bg-[#0096a6] text-white px-2 py-0.5 rounded-full flex items-center gap-1 shadow-xs font-dana ss02 text-xs font-bold z-10">
            <span>{doctor.rating}</span>
            <FaStar className="w-3 h-3 text-amber-300 fill-amber-300" />
          </div>
        </div>

        <h3 className="text-slate-800 font-bold text-sm sm:text-base text-center mt-3.5 line-clamp-1">
          {doctor.name}
        </h3>

        <p className="text-slate-500 font-medium text-xs sm:text-sm text-center mt-1">
          {doctor.specialty}
        </p>

        <div className="flex items-center justify-center gap-1 text-xs text-slate-400 mt-2 font-dana ss02">
          <LuMapPin className="w-3.5 h-3.5 text-[#0096a6] shrink-0" />
          <span className="text-[11px] sm:text-xs text-slate-400 truncate max-w-[180px]">
            {doctor.location}
          </span>
        </div>
      </div>

      <Link
        href={doctor.href}
        className="w-full py-2.5 rounded-xl border border-sky-200 text-[#0284c7] hover:bg-[#0284c7] hover:text-white font-medium text-xs sm:text-sm transition-all duration-200 text-center mt-4 block"
      >
        نوبت بگیرید
      </Link>
    </div>
  );
};

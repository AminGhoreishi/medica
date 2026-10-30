import Image from "next/image";
import Link from "next/link";
import { FaStar } from "react-icons/fa6";
import type { DoctorSimilarCardProps } from "@/types";

export const DoctorSimilarCard = ({
  doctor,
  className,
}: DoctorSimilarCardProps) => {
  const { name, specialty, rating, reviewsCount, imageUrl, href } = doctor;

  return (
    <div
      className={`bg-white rounded-3xl border border-slate-200/80 p-4 sm:p-5 flex flex-col justify-between shadow-xs hover:shadow-md transition-all duration-200 ${className ?? ""}`}
    >
      <div className="flex flex-col items-center">
        <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-2xl overflow-hidden relative bg-slate-50 border border-slate-100 shadow-xs">
          <Image
            src={imageUrl}
            alt={name}
            fill
            sizes="(max-width: 640px) 96px, 112px"
            className="object-cover object-top"
          />
        </div>

        <h3 className="font-bold text-sm sm:text-base text-slate-800 text-center mt-3 line-clamp-1">
          {name}
        </h3>

        <p className="text-xs text-slate-500 font-medium text-center mt-1">
          {specialty}
        </p>

        <div className="flex items-center justify-center gap-1.5 text-xs text-slate-500 font-dana mt-2.5">
          <FaStar className="w-3.5 h-3.5 text-amber-400 fill-amber-400 shrink-0" />
          <span className="font-bold text-slate-700">{rating}</span>
          <span className="w-1 h-1 rounded-full bg-blue-400 shrink-0" />
          <span className="text-slate-400">{reviewsCount} نظر</span>
        </div>
      </div>

      <Link
        href={href}
        className="w-full py-2.5 px-3 rounded-xl bg-[#0096a6] hover:bg-[#007f8c] active:bg-[#006e7a] text-white text-xs sm:text-sm font-medium transition-all duration-200 text-center block mt-4 shadow-xs"
      >
        + مشاهده پروفایل
      </Link>
    </div>
  );
};


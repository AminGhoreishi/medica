import Link from "next/link";
import { MdVerified } from "react-icons/md";
import { LuStar, LuArrowUpLeft } from "react-icons/lu";
import type { DoctorDashboardProfileInfoProps } from "@/types";

export const DoctorDashboardProfileInfo = ({
  name,
  specialty,
  isVerified = true,
  rating,
  reviewsCount,
  profileSlug,
  className,
}: DoctorDashboardProfileInfoProps) => {
  return (
    <div className={`flex flex-col gap-2 sm:gap-2.5 ${className ?? ""}`}>
      <div className="flex items-center gap-1.5">
        <h2 className="text-base sm:text-lg md:text-xl font-bold text-slate-900">{name}</h2>
        {isVerified && (
          <MdVerified className="w-5 h-5 text-blue-500 shrink-0" title="پزشک تایید شده" />
        )}
      </div>

      <p className="text-xs sm:text-sm font-medium text-slate-600">{specialty}</p>

      <div className="flex items-center gap-1.5 text-xs sm:text-sm">
        <LuStar className="w-4 h-4 text-amber-400 fill-amber-400 shrink-0" />
        <span className="font-bold text-slate-800">{rating.toLocaleString("fa-IR")}</span>
        <span className="text-slate-400 text-xs">({reviewsCount.toLocaleString("fa-IR")} نظر)</span>
      </div>

      <div className="pt-1">
        <Link
          href={`/doctor/${profileSlug}`}
          className="inline-flex items-center gap-2 px-4 py-2 sm:px-5 sm:py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs sm:text-sm font-semibold shadow-xs transition-colors active:scale-[0.99]"
        >
          <LuArrowUpLeft className="w-4 h-4 shrink-0" />
          <span>مشاهده پروفایل عمومی من در سایت</span>
        </Link>
      </div>
    </div>
  );
};

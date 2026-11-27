import { LuIdCard, LuCoins, LuPhone, LuMapPin, LuStar } from "react-icons/lu";
import { formatNumber, toPersianDigits } from "@/utils";
import { cn } from "@/lib/utils";
import type { AdminDoctorDetailsProps } from "@/types";

export const AdminDoctorDetails = ({
  doctor,
  className,
}: AdminDoctorDetailsProps) => {
  return (
    <div className={cn("space-y-2", className)}>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs">
        {doctor.medicalCouncilCode && (
          <div className="flex items-center gap-1.5 p-2 rounded-xl bg-slate-50">
            <LuIdCard className="size-3.5 text-slate-400 shrink-0" />
            <span className="text-slate-500">نظام پزشکی:</span>
            <span className="font-bold text-slate-800 font-dana ss02 mr-auto">
              {toPersianDigits(doctor.medicalCouncilCode)}
            </span>
          </div>
        )}

        <div className="flex items-center gap-1.5 p-2 rounded-xl bg-slate-50">
          <LuCoins className="size-3.5 text-slate-400 shrink-0" />
          <span className="text-slate-500">تعرفه ویزیت:</span>
          <span className="font-bold text-slate-800 mr-auto font-dana ss02">
            {toPersianDigits(formatNumber(doctor.visitFee))} تومان
          </span>
        </div>

        {doctor.phone && (
          <div className="flex items-center gap-1.5 p-2 rounded-xl bg-slate-50">
            <LuPhone className="size-3.5 text-slate-400 shrink-0" />
            <span className="text-slate-500">شماره تماس:</span>
            <span className="font-bold font-dana ss02 text-slate-800 mr-auto" dir="ltr">
              {toPersianDigits(doctor.phone)}
            </span>
          </div>
        )}

        <div className="flex items-center gap-1.5 p-2 rounded-xl bg-slate-50">
          <LuStar className="size-3.5 text-amber-500 shrink-0 fill-amber-500" />
          <span className="text-slate-500">امتیاز:</span>
          <span className="font-bold font-dana ss02 text-slate-800 mr-auto">
            {toPersianDigits(doctor.rating)} ({toPersianDigits(doctor.reviewCount)} نظر)
          </span>
        </div>
      </div>

      <div className="flex items-start gap-1.5 p-2 rounded-xl bg-slate-50 text-xs">
        <LuMapPin className="size-3.5 text-slate-400 shrink-0 mt-0.5" />
        <span className="text-slate-500 shrink-0">نشانی / شهر:</span>
        <span className="font-medium text-slate-700 leading-relaxed">
          {doctor.address || doctor.location}
        </span>
      </div>
    </div>
  );
};

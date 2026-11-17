import { LuIdCard, LuCoins, LuPhone, LuMapPin } from "react-icons/lu";
import { formatNumber, toPersianDigits } from "@/utils";
import { cn } from "@/lib/utils";
import type { AdminDoctorApplicationDetailsProps } from "@/types";

export const AdminDoctorApplicationDetails = ({
  application,
  className,
}: AdminDoctorApplicationDetailsProps) => {
  return (
    <div className={cn("space-y-2", className)}>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs">
        <div className="flex items-center gap-1.5 p-2 rounded-xl bg-slate-50">
          <LuIdCard className="size-3.5 text-slate-400 shrink-0" />
          <span className="text-slate-500">نظام پزشکی:</span>
          <span className="font-bold text-slate-800 font-dana ss02 mr-auto">
            {toPersianDigits(application.medicalCouncilCode)}
          </span>
        </div>

        <div className="flex items-center gap-1.5 p-2 rounded-xl bg-slate-50">
          <LuCoins className="size-3.5 text-slate-400 shrink-0" />
          <span className="text-slate-500">تعرفه ویزیت:</span>
          <span className="font-bold text-slate-800 mr-auto font-dana ss02">
            {toPersianDigits(formatNumber(application.visitFee))} تومان
          </span>
        </div>

        <div className="flex items-center gap-1.5 p-2 rounded-xl bg-slate-50">
          <LuPhone className="size-3.5 text-slate-400 shrink-0" />
          <span className="text-slate-500">شماره تماس:</span>
          <span className="font-bold font-dana ss02 text-slate-800 mr-auto" dir="ltr">
            {toPersianDigits(application.phone)}
          </span>
        </div>
      </div>

      <div className="flex items-start gap-1.5 p-2 rounded-xl bg-slate-50 text-xs">
        <LuMapPin className="size-3.5 text-slate-400 shrink-0 mt-0.5" />
        <span className="text-slate-500 shrink-0">نشانی مطب:</span>
        <span className="font-medium text-slate-700 leading-relaxed">
          {application.address}
        </span>
      </div>
    </div>
  );
};

import { LuPhone, LuMapPin, LuIdCard, LuStethoscope, LuCoins } from "react-icons/lu";
import { formatNumber, toPersianDigits } from "@/utils";
import type { UserDashboardApplicationDetailsProps } from "@/types";

export const UserDashboardApplicationDetails = ({
  application,
  className,
}: UserDashboardApplicationDetailsProps) => {
  return (
    <div className={`space-y-3 ${className ?? ""}`}>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
        <div className="flex items-center gap-2 p-3 rounded-xl bg-slate-50 border border-slate-100">
          <LuIdCard className="size-4 text-slate-400 shrink-0" />
          <span className="text-slate-500">شماره نظام پزشکی:</span>
          <span className="font-bold text-slate-800 font-dana ss02 mr-auto">
            {toPersianDigits(application.medicalCouncilCode)}
          </span>
        </div>

        <div className="flex items-center gap-2 p-3 rounded-xl bg-slate-50 border border-slate-100">
          <LuStethoscope className="size-4 text-slate-400 shrink-0" />
          <span className="text-slate-500">تخصص:</span>
          <span className="font-bold text-slate-800 mr-auto">{application.specialty}</span>
        </div>

        <div className="flex items-center gap-2 p-3 rounded-xl bg-slate-50 border border-slate-100">
          <LuCoins className="size-4 text-slate-400 shrink-0" />
          <span className="text-slate-500">تعرفه ویزیت:</span>
          <span className="font-bold text-slate-800 mr-auto font-dana ss02">
            {toPersianDigits(formatNumber(application.visitFee))} تومان
          </span>
        </div>

        <div className="flex items-center gap-2 p-3 rounded-xl bg-slate-50 border border-slate-100">
          <LuPhone className="size-4 text-slate-400 shrink-0" />
          <span className="text-slate-500">تلفن تماس:</span>
          <span className="font-bold text-slate-800 font-dana ss02 mr-auto" dir="ltr">
            {toPersianDigits(application.phone)}
          </span>
        </div>
      </div>

      <div className="flex items-start gap-2 p-3 rounded-xl bg-slate-50 border border-slate-100 text-xs">
        <LuMapPin className="size-4 text-slate-400 shrink-0 mt-0.5" />
        <span className="text-slate-500 shrink-0">نشانی مطب:</span>
        <span className="font-medium text-slate-700 leading-relaxed">{application.address}</span>
      </div>
    </div>
  );
};

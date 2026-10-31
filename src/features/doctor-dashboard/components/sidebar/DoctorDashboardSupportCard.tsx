import { LuHeadphones } from "react-icons/lu";
import type { DoctorDashboardSupportCardProps } from "@/types";

export const DoctorDashboardSupportCard = ({
  supportInfo,
  className,
}: DoctorDashboardSupportCardProps) => {
  return (
    <div
      className={`rounded-2xl bg-blue-50/70 border border-blue-100/70 p-4 text-center flex flex-col items-center gap-2.5 ${
        className ?? ""
      }`}
    >
      <div className="flex items-center justify-center w-10 h-10 rounded-full bg-blue-100/80 text-blue-600">
        <LuHeadphones className="w-5 h-5" />
      </div>

      <div className="flex flex-col gap-1">
        <span className="text-sm font-bold text-slate-800">{supportInfo.title}</span>
        <span className="text-xs text-slate-500 font-medium">{supportInfo.workingHoursText}</span>
      </div>

      {supportInfo.phoneNumber ? (
        <a
          href={`tel:${supportInfo.phoneNumber}`}
          className="w-full mt-1 py-2.5 px-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold text-center transition-colors shadow-xs active:scale-[0.99]"
        >
          {supportInfo.buttonText}
        </a>
      ) : (
        <button
          type="button"
          className="w-full mt-1 py-2.5 px-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold transition-colors shadow-xs active:scale-[0.99]"
        >
          {supportInfo.buttonText}
        </button>
      )}
    </div>
  );
};

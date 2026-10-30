import { LuSquareActivity } from "react-icons/lu";
import type { DoctorServicesHeaderProps } from "@/types";

export const DoctorServicesHeader = ({
  title = "خدمات",
  subtitle = "خدمات قابل ارائه توسط دکتر مهدوی",
  className,
}: DoctorServicesHeaderProps) => {
  return (
    <div className={`flex flex-col gap-1 ${className ?? ""}`}>
      <div className="flex items-center gap-2">
        <LuSquareActivity className="w-5 h-5 text-blue-500 shrink-0" />
        <h2 className="text-base sm:text-lg font-bold text-slate-800">
          {title}
        </h2>
      </div>
      <p className="text-xs sm:text-sm text-slate-500 font-medium">
        {subtitle}
      </p>
    </div>
  );
};

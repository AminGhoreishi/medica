import { LuClock } from "react-icons/lu";
import { DoctorWorkingHoursCard } from "./DoctorWorkingHoursCard";
import type { DoctorWorkingHoursProps } from "@/types";

export const DoctorWorkingHours = ({
  workingDays = [],
  title = "ساعات کاری",
  className,
}: DoctorWorkingHoursProps) => {
  if (!workingDays || workingDays.length === 0) {
    return null;
  }

  return (
    <div className={`flex flex-col gap-3.5 ${className ?? ""}`}>
      <div className="flex items-center gap-2">
        <LuClock className="w-5 h-5 text-blue-500 shrink-0" />
        <h2 className="text-base sm:text-lg font-bold text-slate-800">{title}</h2>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-3">
        {workingDays.map((dayItem) => (
          <DoctorWorkingHoursCard key={dayItem.id} dayItem={dayItem} />
        ))}
      </div>
    </div>
  );
};

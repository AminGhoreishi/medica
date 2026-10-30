import { LuBrain, LuBaby, LuHeartPulse } from "react-icons/lu";
import type { DoctorServiceCardProps, DoctorServiceIconType } from "@/types";

const renderServiceIcon = (iconType?: DoctorServiceIconType, id?: string) => {
  const type = iconType ?? id;
  if (type === "child") {
    return <LuBaby className="w-5 h-5 text-blue-600" />;
  }
  if (type === "internal") {
    return <LuHeartPulse className="w-5 h-5 text-blue-600" />;
  }
  return <LuBrain className="w-5 h-5 text-blue-600" />;
};

export const DoctorServiceCard = ({
  service,
  isSelected,
  onSelect,
}: DoctorServiceCardProps) => {
  const { id, title, price, iconType } = service;

  return (
    <button
      type="button"
      role="radio"
      aria-checked={isSelected}
      onClick={() => onSelect(id)}
      className={`relative flex flex-col justify-between p-4 rounded-2xl bg-white text-right cursor-pointer transition-all duration-200 border-2 ${
        isSelected
          ? "border-blue-400 shadow-sm"
          : "border-slate-200/80 hover:border-slate-300"
      }`}
    >
      <div className="flex items-center justify-between w-full">
        <div className="w-9 h-9 rounded-full bg-blue-50 flex items-center justify-center shrink-0">
          {renderServiceIcon(iconType, id)}
        </div>
        <div
          className={`w-4 h-4 rounded-full border-2 flex items-center justify-center transition-colors ${
            isSelected ? "border-blue-500" : "border-slate-300"
          }`}
        >
          {isSelected && (
            <span className="w-2 h-2 rounded-full bg-blue-500" />
          )}
        </div>
      </div>

      <div className="my-3">
        <span className="text-sm sm:text-base font-bold text-slate-800">
          {title}
        </span>
      </div>

      <div className="flex items-center gap-1.5 w-full">
        <span
          className={`w-2.5 h-2.5 rounded-full transition-colors ${
            isSelected ? "bg-blue-500" : "border border-slate-300"
          }`}
        />
        <span className="text-xs sm:text-sm font-semibold text-slate-700 font-dana">
          {price}
        </span>
      </div>
    </button>
  );
};

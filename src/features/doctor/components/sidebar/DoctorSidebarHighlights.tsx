import { LuClock, LuUser, LuShieldCheck, LuUsers } from "react-icons/lu";
import type { DoctorHighlightIconType, DoctorSidebarHighlightsProps } from "@/types";

const renderHighlightIcon = (iconType: DoctorHighlightIconType) => {
  switch (iconType) {
    case "clock":
      return <LuClock className="w-4 h-4 text-slate-400 shrink-0" />;
    case "specialist":
      return <LuUser className="w-4 h-4 text-slate-400 shrink-0" />;
    case "satisfaction":
      return <LuShieldCheck className="w-4 h-4 text-slate-400 shrink-0" />;
    case "appointments":
      return <LuUsers className="w-4 h-4 text-slate-400 shrink-0" />;
  }
};

export const DoctorSidebarHighlights = ({ highlights }: DoctorSidebarHighlightsProps) => {
  if (!highlights || highlights.length === 0) {
    return null;
  }

  return (
    <div className="flex flex-col gap-2.5 pt-4 border-t border-slate-100">
      {highlights.map((item) => (
        <div key={item.id} className="flex items-center gap-2 text-xs text-slate-600 font-dana">
          {renderHighlightIcon(item.iconType)}
          <span className="text-slate-600 font-medium">{item.label}</span>
        </div>
      ))}
    </div>
  );
};

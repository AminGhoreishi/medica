"use client";

import { useState } from "react";
import { LuPlus, LuMinus } from "react-icons/lu";
import type { DoctorBioSectionProps } from "@/types";

export const DoctorBioSection = ({
  name,
  specialty,
  bioSummary,
  bioFull,
  className,
}: DoctorBioSectionProps) => {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <div className={`flex flex-col gap-3 ${className ?? ""}`}>
      <div>
        <h1 className="text-xl sm:text-2xl lg:text-3xl font-bold text-slate-800">
          {name}
        </h1>
        <p className="text-sm sm:text-base text-slate-500 font-medium mt-1">
          {specialty}
        </p>
      </div>

      <div className="text-slate-600 text-xs sm:text-sm leading-relaxed space-y-2">
        <p>{bioSummary}</p>
        {isExpanded && bioFull && (
          <p className="animate-fadeIn">{bioFull}</p>
        )}
      </div>

      {bioFull && (
        <button
          type="button"
          onClick={() => setIsExpanded((prev) => !prev)}
          className="inline-flex items-center gap-1 px-4 py-2 rounded-full bg-cyan-50/80 hover:bg-cyan-100 text-[#0096a6] text-xs sm:text-sm font-semibold transition-all duration-200 cursor-pointer self-start active:scale-98 mt-1"
        >
          {isExpanded ? (
            <>
              <LuMinus className="w-3.5 h-3.5" />
              <span>مشاهده کمتر</span>
            </>
          ) : (
            <>
              <LuPlus className="w-3.5 h-3.5" />
              <span>مشاهده بیشتر</span>
            </>
          )}
        </button>
      )}
    </div>
  );
};


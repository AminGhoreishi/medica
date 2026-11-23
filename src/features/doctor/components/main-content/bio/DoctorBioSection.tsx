"use client";

import { useState, useRef, useEffect } from "react";
import { useRouter } from "next/navigation";
import { LuPlus, LuMinus, LuBookmark } from "react-icons/lu";
import { setDoctorBookmarkAction } from "../../../actions/bookmark.actions";
import type { DoctorBioSectionProps } from "@/types";

export const DoctorBioSection = ({
  doctorId,
  name,
  specialty,
  bioSummary,
  bioFull,
  isBookmarked: initialIsBookmarked = false,
  className,
}: DoctorBioSectionProps) => {
  const router = useRouter();
  const [isExpanded, setIsExpanded] = useState(false);
  const [isBookmarked, setIsBookmarked] = useState(initialIsBookmarked);

  const syncedStateRef = useRef(initialIsBookmarked);
  const targetStateRef = useRef(initialIsBookmarked);
  const debounceTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (debounceTimerRef.current) {
        clearTimeout(debounceTimerRef.current);
      }
    };
  }, []);

  const handleToggleBookmark = () => {
    if (!doctorId) {
      return;
    }

    const nextState = !isBookmarked;
    setIsBookmarked(nextState);
    targetStateRef.current = nextState;

    if (debounceTimerRef.current) {
      clearTimeout(debounceTimerRef.current);
    }

    debounceTimerRef.current = setTimeout(async () => {
      const target = targetStateRef.current;

      if (target === syncedStateRef.current) {
        return;
      }

      try {
        const result = await setDoctorBookmarkAction(doctorId, target);
        if (result.success) {
          syncedStateRef.current = result.isBookmarked;
          setIsBookmarked(result.isBookmarked);
        } else {
          setIsBookmarked(syncedStateRef.current);
          targetStateRef.current = syncedStateRef.current;
          if (result.error?.includes("وارد حساب کاربری")) {
            router.push("/login");
          }
        }
      } catch {
        setIsBookmarked(syncedStateRef.current);
        targetStateRef.current = syncedStateRef.current;
      }
    }, 400);
  };

  return (
    <div className={`flex flex-col gap-3 ${className ?? ""}`}>
      <div>
        <div className="flex items-center gap-2.5 sm:gap-3">
          <h1 className="text-xl sm:text-2xl lg:text-3xl font-bold text-slate-800">{name}</h1>
          <button
            type="button"
            onClick={handleToggleBookmark}
            aria-label="نشان کردن"
            className="p-1.5 sm:p-2 rounded-xl text-slate-400 hover:text-[#0096a6] hover:bg-slate-100 transition-all duration-200 cursor-pointer active:scale-95"
          >
            <LuBookmark
              className={`w-5 h-5 sm:w-6 sm:h-6 transition-colors ${
                isBookmarked ? "text-[#0096a6] fill-[#0096a6]" : "text-slate-400"
              }`}
            />
          </button>
        </div>
        <p className="text-sm sm:text-base text-slate-500 font-medium mt-1">{specialty}</p>
      </div>

      {bioSummary && (
        <div className="text-slate-600 text-xs sm:text-sm leading-relaxed space-y-2">
          <p>{bioSummary}</p>
          {isExpanded && bioFull && <p className="animate-fadeIn">{bioFull}</p>}
        </div>
      )}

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

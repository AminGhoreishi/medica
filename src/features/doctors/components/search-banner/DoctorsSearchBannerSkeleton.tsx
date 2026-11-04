import type { BaseComponentProps } from "@/types";

export const DoctorsSearchBannerSkeleton = ({
  className,
}: BaseComponentProps) => {
  return (
    <div
      aria-hidden="true"
      className={`relative w-full overflow-hidden rounded-3xl border border-[#cfe3f8]/70 bg-gradient-to-r from-[#d9ebfc]/70 via-[#edf5fe]/70 to-[#e0effd]/70 p-6 sm:p-8 lg:px-10 lg:py-6 shadow-[0_8px_30px_rgb(0,0,0,0.02)] animate-pulse ${
        className ?? ""
      }`}
      dir="rtl"
    >
      <div className="flex items-center justify-between gap-4 lg:gap-6 relative z-10 min-h-[220px]">
        <div className="hidden lg:flex items-center justify-center shrink-0 w-48 xl:w-56">
          <div className="w-40 xl:w-48 h-48 xl:h-52 rounded-2xl bg-white/40" />
        </div>

        <div className="flex-1 flex flex-col items-center text-center max-w-2xl mx-auto py-4 w-full">
          <div className="h-8 sm:h-9 lg:h-10 w-56 sm:w-72 rounded-xl bg-white/70 mb-3" />
          <div className="h-4 sm:h-5 w-48 sm:w-80 rounded-lg bg-white/50 mb-7" />

          <div className="w-full max-w-xl h-12 sm:h-13 bg-white/90 rounded-full border border-slate-200/60 shadow-sm flex items-center justify-between p-1.5 sm:p-2">
            <div className="flex items-center gap-3 pr-3 flex-1">
              <div className="w-5 h-5 rounded-full bg-slate-200/70 shrink-0" />
              <div className="h-3.5 w-36 sm:w-48 rounded bg-slate-200/50" />
            </div>
            <div className="w-16 sm:w-20 h-9 rounded-full bg-blue-300/60 shrink-0" />
          </div>
        </div>

        <div className="hidden lg:flex items-center justify-center shrink-0 w-48 xl:w-56">
          <div className="w-40 xl:w-48 h-44 xl:h-48 rounded-2xl bg-white/40" />
        </div>
      </div>
    </div>
  );
};


import type { DoctorsCardSkeletonProps } from "@/types";

export const DoctorsCardSkeleton = ({ className }: DoctorsCardSkeletonProps) => {
  return (
    <div
      className={`bg-white rounded-3xl p-5 border border-slate-100 shadow-[0_4px_20px_-4px_rgba(0,0,0,0.04)] flex flex-col justify-between animate-pulse ${
        className ?? ""
      }`}
      dir="rtl"
    >
      <div>
        <div className="w-24 h-24 sm:w-28 sm:h-28 mx-auto rounded-2xl bg-slate-200/80 mt-1" />

        <div className="h-4 w-32 mx-auto bg-slate-200/80 rounded-md mt-4" />

        <div className="h-3 w-40 mx-auto bg-slate-200/60 rounded-md mt-2" />

        <div className="h-3 w-24 mx-auto bg-slate-200/50 rounded-md mt-3" />

        <div className="mt-5 pt-3 border-t border-slate-100 flex flex-col gap-2">
          <div className="h-3 w-3/4 bg-slate-200/60 rounded-md" />
          <div className="h-3 w-1/2 bg-slate-200/60 rounded-md" />
        </div>
      </div>

      <div className="mt-5">
        <div className="h-10 w-full bg-slate-100 rounded-xl" />
      </div>
    </div>
  );
};


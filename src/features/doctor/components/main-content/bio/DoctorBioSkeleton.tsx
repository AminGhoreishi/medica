import type { DoctorBioSkeletonProps } from "@/types";

export const DoctorBioSkeleton = ({ className }: DoctorBioSkeletonProps) => {
  return (
    <div
      className={`bg-white rounded-2xl sm:rounded-3xl border border-slate-100 p-5 sm:p-6 shadow-2xs flex flex-col gap-4 animate-pulse ${
        className ?? ""
      }`}
      dir="rtl"
    >
      <div className="flex items-center gap-2">
        <div className="w-5 h-5 bg-slate-200/80 rounded shrink-0" />
        <div className="h-5 w-28 bg-slate-200/80 rounded-md" />
      </div>

      <div className="flex flex-col gap-2.5">
        <div className="h-4 w-full bg-slate-200/60 rounded" />
        <div className="h-4 w-5/6 bg-slate-200/60 rounded" />
        <div className="h-4 w-3/4 bg-slate-200/50 rounded" />
      </div>
    </div>
  );
};

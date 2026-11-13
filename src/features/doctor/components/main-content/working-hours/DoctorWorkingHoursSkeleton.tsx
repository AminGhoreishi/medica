import type { DoctorWorkingHoursSkeletonProps } from "@/types";

export const DoctorWorkingHoursSkeleton = ({
  className,
}: DoctorWorkingHoursSkeletonProps) => {
  return (
    <div className={`flex flex-col gap-3.5 animate-pulse ${className ?? ""}`} dir="rtl">
      <div className="flex items-center gap-2">
        <div className="w-5 h-5 bg-slate-200/80 rounded shrink-0" />
        <div className="h-5 w-24 bg-slate-200/80 rounded-md" />
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-3">
        {[1, 2, 3, 4, 5, 6, 7].map((item) => (
          <div
            key={item}
            className="flex flex-col items-center justify-between p-3.5 rounded-2xl bg-white border border-slate-100 min-h-[96px]"
          >
            <div className="h-4 w-12 bg-slate-200/70 rounded" />
            <div className="h-3 w-16 bg-slate-100 rounded mt-1" />
            <div className="h-4 w-12 bg-slate-100 rounded-full mt-2" />
          </div>
        ))}
      </div>
    </div>
  );
};

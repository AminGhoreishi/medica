import { DoctorBioSkeleton } from "./bio";
import { DoctorWorkingHoursSkeleton } from "./working-hours";
import { DoctorBookingSkeleton } from "./booking";
import { DoctorSimilarDoctorsSkeleton } from "./similar-doctors";
import type { DoctorMainContentSkeletonProps } from "@/types";

export const DoctorMainContentSkeleton = ({
  className,
}: DoctorMainContentSkeletonProps) => {
  return (
    <section className={`flex flex-col gap-6 ${className ?? ""}`} dir="rtl">
      <div className="flex items-center gap-2 animate-pulse">
        <div className="h-4 w-48 bg-slate-200/70 rounded-md" />
      </div>

      <div className="animate-pulse mt-1">
        <div className="h-7 w-28 bg-slate-200/70 rounded-full" />
      </div>

      <DoctorBioSkeleton className="mt-1" />

      <div className="flex flex-col gap-3.5 animate-pulse mt-1">
        <div className="flex items-center gap-2">
          <div className="w-5 h-5 bg-slate-200/80 rounded shrink-0" />
          <div className="h-5 w-24 bg-slate-200/80 rounded-md" />
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {[1, 2, 3, 4].map((item) => (
            <div key={item} className="aspect-[4/3] rounded-2xl bg-slate-200/70" />
          ))}
        </div>
      </div>

      <div className="flex flex-col gap-3.5 animate-pulse mt-1">
        <div className="flex items-center gap-2">
          <div className="w-5 h-5 bg-slate-200/80 rounded shrink-0" />
          <div className="h-5 w-28 bg-slate-200/80 rounded-md" />
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {[1, 2, 3].map((item) => (
            <div
              key={item}
              className="h-16 bg-white rounded-2xl border border-slate-100 p-4"
            />
          ))}
        </div>
      </div>

      <DoctorWorkingHoursSkeleton className="mt-1" />

      <DoctorBookingSkeleton className="mt-1" />

      <div className="flex flex-col gap-3.5 animate-pulse mt-1">
        <div className="flex items-center gap-2">
          <div className="w-5 h-5 bg-slate-200/80 rounded shrink-0" />
          <div className="h-5 w-48 bg-slate-200/80 rounded-md" />
        </div>
        <div className="h-20 bg-white rounded-2xl border border-slate-100" />
        <div className="h-32 bg-white rounded-2xl border border-slate-100" />
      </div>

      <DoctorSimilarDoctorsSkeleton className="mt-1" />
    </section>
  );
};

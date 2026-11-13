import type { DoctorSimilarDoctorsSkeletonProps } from "@/types";

export const DoctorSimilarDoctorsSkeleton = ({
  className,
}: DoctorSimilarDoctorsSkeletonProps) => {
  return (
    <div className={`flex flex-col gap-3.5 animate-pulse ${className ?? ""}`} dir="rtl">
      <div className="flex items-center gap-2">
        <div className="w-5 h-5 bg-slate-200/80 rounded shrink-0" />
        <div className="h-5 w-40 bg-slate-200/80 rounded-md" />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {[1, 2, 3].map((item) => (
          <div
            key={item}
            className="bg-white rounded-3xl border border-slate-100 p-4 sm:p-5 flex flex-col justify-between"
          >
            <div className="flex flex-col items-center">
              <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-2xl bg-slate-200/80" />
              <div className="h-4 w-28 bg-slate-200/80 rounded mt-3" />
              <div className="h-3 w-20 bg-slate-200/60 rounded mt-1.5" />
              <div className="h-3 w-16 bg-slate-100 rounded mt-2.5" />
            </div>
            <div className="h-9 w-full bg-slate-200/70 rounded-xl mt-4" />
          </div>
        ))}
      </div>
    </div>
  );
};

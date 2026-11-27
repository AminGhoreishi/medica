import type { DoctorSidebarSkeletonProps } from "@/types";

export const DoctorSidebarSkeleton = ({ className }: DoctorSidebarSkeletonProps) => {
  return (
    <aside
      className={`bg-white rounded-3xl border border-slate-100 p-4 sm:p-5 shadow-[0_4px_20px_-4px_rgba(0,0,0,0.05)] flex flex-col gap-4 animate-pulse ${
        className ?? ""
      }`}
      dir="rtl"
    >
      <div className="flex flex-col items-center">
        <div className="w-full aspect-[4/3] rounded-2xl bg-slate-200/80" />
        <div className="h-5 w-36 bg-slate-200/80 rounded-lg mt-3" />
        <div className="h-3.5 w-24 bg-slate-200/60 rounded-md mt-2" />
        <div className="h-3 w-28 bg-slate-100 rounded-md mt-1.5" />
      </div>

      <div className="flex flex-col gap-2.5 pt-4 border-t border-slate-100">
        {[1, 2, 3, 4].map((item) => (
          <div key={item} className="flex items-center gap-2">
            <div className="w-4 h-4 bg-slate-200/70 rounded shrink-0" />
            <div className="h-3 w-28 bg-slate-200/60 rounded" />
          </div>
        ))}
      </div>

      <div className="flex flex-col gap-2.5 pt-4 border-t border-slate-100">
        <div className="h-4 w-16 bg-slate-200/80 rounded" />
        <div className="flex flex-col gap-2">
          {[1, 2].map((item) => (
            <div key={item} className="flex items-center justify-between py-0.5">
              <div className="h-3 w-20 bg-slate-200/60 rounded" />
              <div className="h-3 w-16 bg-slate-200/60 rounded" />
            </div>
          ))}
        </div>
      </div>

      <div className="h-11 w-full bg-slate-200/80 rounded-xl mt-1" />
    </aside>
  );
};

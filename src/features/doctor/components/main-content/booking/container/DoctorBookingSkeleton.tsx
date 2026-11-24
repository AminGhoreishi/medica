import type { DoctorBookingSkeletonProps } from "@/types";

export const DoctorBookingSkeleton = ({ className }: DoctorBookingSkeletonProps) => {
  return (
    <section
      className={`rounded-2xl sm:rounded-3xl border border-sky-100 bg-white p-5 sm:p-6 shadow-2xs flex flex-col gap-5 sm:gap-6 animate-pulse ${
        className ?? ""
      }`}
      dir="rtl"
    >
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-5 h-5 bg-slate-200/80 rounded shrink-0" />
          <div className="h-5 w-32 bg-slate-200/80 rounded-md" />
        </div>
        <div className="h-4 w-28 bg-slate-100 rounded-md" />
      </div>

      <div className="flex items-center justify-between bg-slate-50/80 p-3 rounded-2xl border border-slate-100">
        <div className="w-8 h-8 bg-slate-200/70 rounded-xl" />
        <div className="h-5 w-28 bg-slate-200/80 rounded-md" />
        <div className="w-8 h-8 bg-slate-200/70 rounded-xl" />
      </div>

      <div className="grid grid-cols-4 sm:grid-cols-7 gap-2">
        {[1, 2, 3, 4, 5, 6, 7].map((item) => (
          <div
            key={item}
            className="flex flex-col items-center justify-center p-3 rounded-2xl border border-slate-100 min-h-[72px] bg-slate-50/50"
          >
            <div className="h-3 w-8 bg-slate-200/70 rounded mb-1" />
            <div className="h-4 w-6 bg-slate-200/80 rounded" />
          </div>
        ))}
      </div>

      <div className="flex items-center justify-center gap-4 py-2 border-t border-slate-100">
        <div className="h-3 w-16 bg-slate-100 rounded" />
        <div className="h-3 w-16 bg-slate-100 rounded" />
        <div className="h-3 w-16 bg-slate-100 rounded" />
      </div>

      <div className="flex flex-col gap-3">
        <div className="h-4 w-24 bg-slate-200/70 rounded" />
        <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-2">
          {[1, 2, 3, 4, 5, 6].map((item) => (
            <div key={item} className="h-10 bg-slate-100 rounded-xl" />
          ))}
        </div>
      </div>

      <div className="h-12 w-full bg-slate-200/80 rounded-xl" />
    </section>
  );
};

import type { BaseComponentProps } from "@/types";

export const UserDashboardSkeleton = ({ className }: BaseComponentProps) => {
  return (
    <div className={`container mx-auto max-w-7xl font-dana animate-pulse ${className ?? ""}`}>
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-4 xl:col-span-3">
          <div className="bg-white rounded-2xl p-6 border border-slate-100 flex flex-col items-center">
            <div className="w-20 h-20 rounded-full bg-slate-200 mb-3" />
            <div className="h-5 w-32 bg-slate-200 rounded-lg mb-2" />
            <div className="h-3 w-24 bg-slate-100 rounded-md mb-4" />
            <div className="w-full grid grid-cols-2 gap-2 pt-4 border-t border-slate-100">
              <div className="h-10 bg-slate-100 rounded-xl" />
              <div className="h-10 bg-slate-100 rounded-xl" />
            </div>
          </div>
          <div className="bg-white rounded-2xl p-3 border border-slate-100 mt-6 flex flex-col gap-2">
            {[1, 2, 3, 4, 5].map((item) => (
              <div key={item} className="h-10 bg-slate-100 rounded-xl" />
            ))}
          </div>
        </div>

        <div className="lg:col-span-8 xl:col-span-9 flex flex-col gap-6">
          <div className="h-24 bg-white rounded-2xl border border-slate-100" />
          <div className="h-20 bg-slate-100 rounded-2xl" />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {[1, 2, 3, 4].map((item) => (
              <div key={item} className="h-28 bg-white rounded-2xl border border-slate-100" />
            ))}
          </div>
          <div className="h-56 bg-white rounded-2xl border border-slate-100" />
          <div className="h-64 bg-white rounded-2xl border border-slate-100" />
        </div>
      </div>
    </div>
  );
};

import type { UserDashboardBookmarksSkeletonProps } from "@/types";

export const UserDashboardBookmarksSkeleton = ({
  className,
}: UserDashboardBookmarksSkeletonProps) => {
  return (
    <div className={`flex flex-col gap-6 animate-pulse ${className ?? ""}`}>
      <div className="h-28 bg-white rounded-2xl border border-slate-100 p-6 flex flex-col justify-between">
        <div className="h-4 w-36 bg-slate-200 rounded" />
        <div className="h-6 w-48 bg-slate-200 rounded-md" />
        <div className="h-3 w-64 bg-slate-100 rounded" />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {[1, 2, 3, 4, 5, 6].map((item) => (
          <div
            key={item}
            className="bg-white rounded-2xl border border-slate-100 p-5 flex flex-col justify-between min-h-[220px]"
          >
            <div>
              <div className="flex items-center gap-3">
                <div className="w-14 h-14 rounded-2xl bg-slate-200 shrink-0" />
                <div className="flex flex-col gap-2 flex-1">
                  <div className="h-4 w-28 bg-slate-200 rounded" />
                  <div className="h-3 w-20 bg-slate-100 rounded" />
                </div>
              </div>

              <div className="flex items-center justify-between mt-4 pt-3.5 border-t border-slate-100">
                <div className="h-3 w-12 bg-slate-200 rounded" />
                <div className="h-3 w-20 bg-slate-100 rounded" />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2 mt-5 pt-3 border-t border-slate-50">
              <div className="h-9 bg-slate-100 rounded-xl" />
              <div className="h-9 bg-slate-200/80 rounded-xl" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

import { cn } from "@/lib/utils";
import type { AdminOverviewSkeletonProps } from "@/types";

export const AdminOverviewSkeleton = ({ className }: AdminOverviewSkeletonProps) => {
  return (
    <div className={cn("flex flex-col gap-6", className)}>
      <div className="h-28 rounded-2xl bg-white border border-slate-100 animate-pulse" />

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {Array.from({ length: 4 }).map((_, index) => (
          <div
            key={index}
            className="h-32 rounded-2xl bg-white border border-slate-100 animate-pulse"
          />
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="h-72 rounded-2xl bg-white border border-slate-100 animate-pulse" />
        <div className="h-72 rounded-2xl bg-white border border-slate-100 animate-pulse" />
      </div>
    </div>
  );
};

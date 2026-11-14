import type { BaseComponentProps } from "@/types";

export const UserDashboardSkeleton = ({ className }: BaseComponentProps) => {
  return (
    <div className={`flex flex-col gap-6 animate-pulse ${className ?? ""}`}>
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
  );
};

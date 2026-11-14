import type { BaseComponentProps } from "@/types";

export const UserDashboardSidebarSkeleton = ({ className }: BaseComponentProps) => {
  return (
    <aside className={`flex flex-col gap-6 animate-pulse ${className ?? ""}`}>
      <div className="bg-white rounded-2xl p-6 border border-slate-100 shadow-xs flex flex-col items-center">
        <div className="w-20 h-20 rounded-full bg-slate-200 mb-3" />
        <div className="h-5 w-32 bg-slate-200 rounded-lg mb-2" />
        <div className="h-3 w-24 bg-slate-100 rounded-md mb-4" />
        <div className="w-full grid grid-cols-2 gap-2 pt-4 border-t border-slate-100">
          <div className="h-10 bg-slate-100 rounded-xl" />
          <div className="h-10 bg-slate-100 rounded-xl" />
        </div>
      </div>

      <div className="bg-white rounded-2xl p-3 border border-slate-100 shadow-xs flex flex-col gap-2">
        {[1, 2, 3, 4, 5, 6].map((item) => (
          <div key={item} className="h-10 bg-slate-100 rounded-xl" />
        ))}
      </div>
    </aside>
  );
};

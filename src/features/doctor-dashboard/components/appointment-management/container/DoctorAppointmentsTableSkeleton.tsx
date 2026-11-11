import type { BaseComponentProps } from "@/types";

export const DoctorAppointmentsTableSkeleton = ({ className }: BaseComponentProps) => {
  return (
    <div className={`flex flex-col gap-4 animate-pulse ${className ?? ""}`} dir="rtl">
      <div className="flex items-center justify-between pb-3 border-b border-slate-100">
        <div className="w-28 h-5 rounded-lg bg-slate-100" />
        <div className="w-36 h-5 rounded-lg bg-slate-100" />
      </div>

      <div className="flex flex-col gap-3.5">
        <div className="h-28 rounded-2xl bg-slate-50 border border-slate-100" />
        <div className="h-28 rounded-2xl bg-slate-50 border border-slate-100" />
        <div className="h-28 rounded-2xl bg-slate-50 border border-slate-100" />
      </div>

      <div className="flex items-center justify-between pt-3 border-t border-slate-100">
        <div className="w-32 h-6 rounded-xl bg-slate-100" />
        <div className="w-48 h-8 rounded-xl bg-slate-100" />
      </div>
    </div>
  );
};


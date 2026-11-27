import type { BaseComponentProps } from "@/types";

export const DoctorDashboardScheduleSkeleton = ({ className }: BaseComponentProps) => {
  return (
    <div className={`flex flex-col gap-6 animate-pulse ${className ?? ""}`} dir="rtl">
      <div className="h-16 rounded-2xl bg-white border border-slate-100" />
      <div className="h-44 rounded-2xl bg-white border border-slate-100" />
      <div className="h-96 rounded-2xl bg-white border border-slate-100" />
    </div>
  );
};


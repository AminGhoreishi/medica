import type { BaseComponentProps } from "@/types";

export const DoctorAppointmentsDateNavSkeleton = ({ className }: BaseComponentProps) => {
  return (
    <div
      className={`flex flex-wrap items-center justify-between gap-3 p-2.5 sm:p-3 rounded-2xl bg-white border border-slate-100 shadow-2xs animate-pulse ${
        className ?? ""
      }`}
      dir="rtl"
    >
      <div className="flex items-center gap-1.5 sm:gap-2">
        <div className="w-8 h-8 rounded-xl bg-slate-100" />
        <div className="w-40 sm:w-48 h-8 rounded-xl bg-slate-100" />
        <div className="w-8 h-8 rounded-xl bg-slate-100" />
      </div>

      <div className="w-20 sm:w-24 h-8 rounded-xl bg-slate-100" />
    </div>
  );
};


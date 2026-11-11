import type { BaseComponentProps } from "@/types";

export const DoctorAppointmentsStatsSkeleton = ({ className }: BaseComponentProps) => {
  return (
    <div
      className={`grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 animate-pulse ${
        className ?? ""
      }`}
      dir="rtl"
    >
      {Array.from({ length: 4 }).map((_, index) => (
        <div
          key={index}
          className="flex items-center gap-3.5 p-3.5 sm:p-4 rounded-2xl bg-white border border-slate-100 shadow-2xs"
        >
          <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-xl bg-slate-100 shrink-0" />
          <div className="flex flex-col gap-2 min-w-0 flex-1">
            <div className="w-12 h-5 rounded-md bg-slate-100" />
            <div className="w-20 h-3 rounded-md bg-slate-100" />
          </div>
        </div>
      ))}
    </div>
  );
};


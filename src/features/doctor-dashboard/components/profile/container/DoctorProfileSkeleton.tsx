import type { BaseComponentProps } from "@/types";

export const DoctorProfileSkeleton = ({ className }: BaseComponentProps) => {
  return (
    <div
      className={`flex flex-col gap-6 max-w-4xl mx-auto pb-10 animate-pulse ${className ?? ""}`}
      dir="rtl"
    >
      <div className="h-16 rounded-2xl bg-white border border-slate-100" />
      <div className="h-44 rounded-2xl bg-white border border-slate-100" />
      <div className="h-48 rounded-2xl bg-white border border-slate-100" />
      <div className="h-40 rounded-2xl bg-white border border-slate-100" />
    </div>
  );
};

import type { UserDashboardAppointmentsSkeletonProps } from "@/types";

export const UserDashboardAppointmentsSkeleton = ({
  className,
}: UserDashboardAppointmentsSkeletonProps) => {
  return (
    <div className={`flex flex-col gap-6 animate-pulse ${className ?? ""}`} dir="rtl">
      <div className="h-32 rounded-2xl bg-white border border-slate-100 p-6 flex flex-col justify-between">
        <div className="h-4 w-40 bg-slate-100 rounded-md" />
        <div className="h-6 w-56 bg-slate-100 rounded-md" />
        <div className="h-4 w-72 bg-slate-100 rounded-md" />
      </div>

      <div className="flex gap-2">
        <div className="h-9 w-28 bg-white border border-slate-100 rounded-xl" />
        <div className="h-9 w-32 bg-white border border-slate-100 rounded-xl" />
        <div className="h-9 w-28 bg-white border border-slate-100 rounded-xl" />
        <div className="h-9 w-24 bg-white border border-slate-100 rounded-xl" />
      </div>

      <div className="flex flex-col gap-4">
        <div className="h-56 rounded-2xl bg-white border border-slate-100 p-5 flex flex-col gap-4">
          <div className="flex justify-between items-center">
            <div className="flex gap-3 items-center">
              <div className="w-12 h-12 rounded-2xl bg-slate-100" />
              <div className="space-y-2">
                <div className="h-4 w-32 bg-slate-100 rounded" />
                <div className="h-3 w-24 bg-slate-100 rounded" />
              </div>
            </div>
            <div className="h-6 w-24 bg-slate-100 rounded-full" />
          </div>
          <div className="h-12 bg-slate-50 rounded-xl" />
          <div className="h-4 w-3/4 bg-slate-100 rounded" />
        </div>

        <div className="h-56 rounded-2xl bg-white border border-slate-100 p-5 flex flex-col gap-4">
          <div className="flex justify-between items-center">
            <div className="flex gap-3 items-center">
              <div className="w-12 h-12 rounded-2xl bg-slate-100" />
              <div className="space-y-2">
                <div className="h-4 w-32 bg-slate-100 rounded" />
                <div className="h-3 w-24 bg-slate-100 rounded" />
              </div>
            </div>
            <div className="h-6 w-24 bg-slate-100 rounded-full" />
          </div>
          <div className="h-12 bg-slate-50 rounded-xl" />
          <div className="h-4 w-3/4 bg-slate-100 rounded" />
        </div>
      </div>
    </div>
  );
};

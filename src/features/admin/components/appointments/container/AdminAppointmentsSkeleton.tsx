import { cn } from "@/lib/utils";
import { AdminAppointmentCardSkeleton } from "../card";
import type { AdminAppointmentsSkeletonProps } from "@/types";

export const AdminAppointmentsSkeleton = ({
  className,
}: AdminAppointmentsSkeletonProps) => {
  return (
    <div className={cn("flex flex-col gap-6", className)}>
      <div className="h-24 rounded-2xl bg-white border border-slate-100 animate-pulse" />
      <div className="h-10 rounded-xl bg-white border border-slate-100 animate-pulse" />
      <div className="flex flex-col gap-4">
        <AdminAppointmentCardSkeleton />
        <AdminAppointmentCardSkeleton />
        <AdminAppointmentCardSkeleton />
      </div>
    </div>
  );
};

import { cn } from "@/lib/utils";
import type { AdminAppointmentCardSkeletonProps } from "@/types";

export const AdminAppointmentCardSkeleton = ({
  className,
}: AdminAppointmentCardSkeletonProps) => {
  return (
    <div
      className={cn(
        "h-44 rounded-2xl bg-white border border-slate-100 animate-pulse p-5",
        className
      )}
    />
  );
};

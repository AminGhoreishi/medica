import { Card, CardHeader } from "@/components/ui";
import { AdminDoctorApplicationCardSkeleton } from "./AdminDoctorApplicationCardSkeleton";
import { cn } from "@/lib/utils";
import type { AdminDoctorApplicationsSkeletonProps } from "@/types";

export const AdminDoctorApplicationsSkeleton = ({
  className,
}: AdminDoctorApplicationsSkeletonProps) => {
  return (
    <div className={cn("flex flex-col gap-6 animate-pulse", className)} dir="rtl">
      <Card className="border border-slate-100 shadow-xs">
        <CardHeader>
          <div className="flex items-center gap-3">
            <div className="size-10 rounded-xl bg-slate-100 shrink-0" />
            <div className="flex flex-col gap-2">
              <div className="h-5 w-48 rounded-lg bg-slate-200" />
              <div className="h-3 w-72 rounded-lg bg-slate-100" />
            </div>
          </div>
        </CardHeader>
      </Card>

      <div className="flex items-center gap-2 overflow-x-auto pb-1 border-b border-slate-100">
        <div className="h-9 w-32 rounded-xl bg-slate-200 shrink-0" />
        <div className="h-9 w-32 rounded-xl bg-slate-100 shrink-0" />
        <div className="h-9 w-28 rounded-xl bg-slate-100 shrink-0" />
        <div className="h-9 w-24 rounded-xl bg-slate-100 shrink-0" />
      </div>

      <div className="flex flex-col gap-4">
        <AdminDoctorApplicationCardSkeleton />
        <AdminDoctorApplicationCardSkeleton />
        <AdminDoctorApplicationCardSkeleton />
      </div>
    </div>
  );
};
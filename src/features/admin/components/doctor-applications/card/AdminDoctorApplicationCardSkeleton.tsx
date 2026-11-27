import { Card, CardHeader, CardContent } from "@/components/ui";
import { cn } from "@/lib/utils";
import type { AdminDoctorApplicationCardSkeletonProps } from "@/types";

export const AdminDoctorApplicationCardSkeleton = ({
  className,
}: AdminDoctorApplicationCardSkeletonProps) => {
  return (
    <Card className={cn("border border-slate-100 shadow-xs animate-pulse", className)} dir="rtl">
      <CardHeader className="flex flex-row items-start justify-between gap-4 pb-3">
        <div className="flex items-center gap-3">
          <div className="size-11 rounded-2xl bg-slate-100 shrink-0" />
          <div className="flex flex-col gap-2">
            <div className="h-4 w-32 rounded-lg bg-slate-200" />
            <div className="h-3 w-24 rounded-lg bg-slate-100" />
          </div>
        </div>
        <div className="h-6 w-24 rounded-full bg-slate-100 shrink-0" />
      </CardHeader>

      <CardContent className="space-y-3 pt-0">
        <div className="space-y-2">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
            <div className="h-9 rounded-xl bg-slate-50 border border-slate-100" />
            <div className="h-9 rounded-xl bg-slate-50 border border-slate-100" />
            <div className="h-9 rounded-xl bg-slate-50 border border-slate-100" />
          </div>
          <div className="h-9 rounded-xl bg-slate-50 border border-slate-100" />
        </div>

        <div className="mt-4 pt-4 border-t border-slate-100 flex items-center justify-end gap-2.5">
          <div className="h-8 w-24 rounded-xl bg-slate-100" />
          <div className="h-8 w-36 rounded-xl bg-slate-200" />
        </div>
      </CardContent>
    </Card>
  );
};
import { Card, CardHeader, CardContent } from "@/components/ui";
import { cn } from "@/lib/utils";
import type { UserProfileSkeletonProps } from "@/types";

export const UserProfileSkeleton = ({ className }: UserProfileSkeletonProps) => {
  return (
    <div className={cn("flex flex-col gap-6 animate-pulse", className)} dir="rtl">
      <Card className="border border-slate-100 shadow-xs">
        <CardHeader>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="size-12 rounded-2xl bg-slate-100 shrink-0" />
              <div className="flex flex-col gap-2">
                <div className="h-5 w-40 rounded-lg bg-slate-200" />
                <div className="h-3 w-56 rounded-lg bg-slate-100" />
              </div>
            </div>
            <div className="h-7 w-28 rounded-full bg-slate-100" />
          </div>
        </CardHeader>
      </Card>

      <Card className="border border-slate-100 shadow-xs">
        <CardHeader className="pb-3">
          <div className="h-5 w-36 rounded-lg bg-slate-200" />
        </CardHeader>
        <CardContent className="space-y-4 pt-1">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="h-10 rounded-xl bg-slate-100" />
            <div className="h-10 rounded-xl bg-slate-100" />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="h-10 rounded-xl bg-slate-100" />
            <div className="h-10 rounded-xl bg-slate-100" />
          </div>
        </CardContent>
      </Card>

      <Card className="border border-slate-100 shadow-xs">
        <CardHeader className="pb-3">
          <div className="h-5 w-32 rounded-lg bg-slate-200" />
        </CardHeader>
        <CardContent className="space-y-4 pt-1">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="h-10 rounded-xl bg-slate-100" />
            <div className="h-10 rounded-xl bg-slate-100" />
            <div className="h-10 rounded-xl bg-slate-100" />
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

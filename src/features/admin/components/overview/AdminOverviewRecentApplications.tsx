import Link from "next/link";
import { LuFileText, LuArrowLeft } from "react-icons/lu";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui";
import { cn } from "@/lib/utils";
import { toPersianDigits } from "@/utils";
import type { AdminOverviewRecentApplicationsProps, DoctorApplicationStatus } from "@/types";

const APPLICATION_STATUS_META: Record<
  DoctorApplicationStatus,
  { label: string; badgeClass: string }
> = {
  pending: {
    label: "در انتظار بررسی",
    badgeClass: "bg-amber-50 text-amber-700 border-amber-200",
  },
  approved: {
    label: "تایید شده",
    badgeClass: "bg-emerald-50 text-emerald-700 border-emerald-200",
  },
  rejected: {
    label: "رد شده",
    badgeClass: "bg-rose-50 text-rose-700 border-rose-200",
  },
};

export const AdminOverviewRecentApplications = ({
  applications,
  className,
}: AdminOverviewRecentApplicationsProps) => {
  return (
    <Card className={cn("border border-slate-100 shadow-xs bg-white", className)}>
      <CardHeader className="flex flex-row items-center justify-between gap-3 pb-4 border-b border-slate-100">
        <div>
          <CardTitle className="text-base font-bold text-slate-800 flex items-center gap-2">
            <LuFileText className="size-4 text-indigo-600" />
            <span>آخرین درخواست‌های پزشکان</span>
          </CardTitle>
          <CardDescription className="text-xs mt-1">
            جدیدترین درخواست‌های ثبت‌شده برای پیوستن به پزشک‌یاب
          </CardDescription>
        </div>
        <Link
          href="/admin/doctor-applications"
          className="inline-flex items-center gap-1 text-xs font-semibold text-indigo-600 hover:text-indigo-700 shrink-0"
        >
          <span>مشاهده همه</span>
          <LuArrowLeft className="size-3.5" />
        </Link>
      </CardHeader>

      <CardContent className="pt-4">
        {applications.length === 0 ? (
          <p className="text-xs text-slate-500 text-center py-8">
            درخواستی برای نمایش وجود ندارد.
          </p>
        ) : (
          <div className="divide-y divide-slate-100">
            {applications.map((item) => {
              const statusMeta = APPLICATION_STATUS_META[item.status];
              return (
                <div
                  key={item.id}
                  className="py-3 first:pt-0 last:pb-0 flex items-center justify-between gap-3"
                >
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-slate-800 truncate">
                      {item.fullName}
                    </p>
                    <p className="text-xs text-slate-500 mt-0.5 truncate">
                      {item.specialty} · نظام پزشکی {toPersianDigits(item.medicalCouncilCode)}
                    </p>
                  </div>
                  <span
                    className={cn(
                      "px-2.5 py-1 rounded-full text-[11px] font-semibold border shrink-0",
                      statusMeta.badgeClass
                    )}
                  >
                    {statusMeta.label}
                  </span>
                </div>
              );
            })}
          </div>
        )}
      </CardContent>
    </Card>
  );
};

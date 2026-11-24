import { LuUser, LuShieldCheck, LuCalendar } from "react-icons/lu";
import { Card, CardHeader, CardTitle, CardDescription } from "@/components/ui";
import { cn } from "@/lib/utils";
import { toPersianDigits } from "@/utils";
import type { UserProfileHeaderProps } from "@/types";

const ROLE_LABELS: Record<string, string> = {
  admin: "مدیر سامانه",
  doctor: "پزشک متخصص",
  user: "بیمار / کاربر عادی",
};

export const UserProfileHeader = ({
  userName,
  userRole = "user",
  createdAt,
  className,
}: UserProfileHeaderProps) => {
  const formattedDate = createdAt
    ? new Intl.DateTimeFormat("fa-IR", {
        year: "numeric",
        month: "long",
        day: "numeric",
      }).format(new Date(createdAt))
    : null;

  return (
    <Card className={cn("border border-slate-100 shadow-xs", className)} dir="rtl">
      <CardHeader>
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="size-12 rounded-2xl bg-cyan-50 text-[#0096a6] flex items-center justify-center shrink-0 shadow-2xs">
              <LuUser className="size-6" />
            </div>
            <div className="flex flex-col gap-0.5">
              <CardTitle className="text-lg font-bold text-slate-800">
                اطلاعات حساب کاربری
              </CardTitle>
              <CardDescription className="text-xs text-slate-400">
                مشاهده و ویرایش مشخصات فردی و تنظیمات حساب {userName}
              </CardDescription>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <span
              className={cn(
                "inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold border",
                userRole === "admin"
                  ? "bg-indigo-50 text-indigo-700 border-indigo-200"
                  : userRole === "doctor"
                  ? "bg-cyan-50 text-cyan-700 border-cyan-200"
                  : "bg-slate-50 text-slate-700 border-slate-200"
              )}
            >
              <LuShieldCheck className="size-3.5" />
              <span>{ROLE_LABELS[userRole] ?? ROLE_LABELS.user}</span>
            </span>

            {formattedDate && (
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium text-slate-500 bg-slate-50 border border-slate-100">
                <LuCalendar className="size-3.5 text-slate-400" />
                <span>عضویت: {toPersianDigits(formattedDate)}</span>
              </span>
            )}
          </div>
        </div>
      </CardHeader>
    </Card>
  );
};

import { LuPhone, LuMail, LuCalendar, LuIdCard } from "react-icons/lu";
import { toPersianDigits } from "@/utils";
import { cn } from "@/lib/utils";
import type { AdminUserDetailsProps } from "@/types";

const ROLE_LABELS = {
  admin: "مدیر سامانه",
  doctor: "پزشک",
  user: "کاربر عادی / بیمار",
} as const;

export const AdminUserDetails = ({
  user,
  className,
}: AdminUserDetailsProps) => {
  const registrationDate = user.createdAt
    ? new Intl.DateTimeFormat("fa-IR", {
        year: "numeric",
        month: "short",
        day: "numeric",
      }).format(new Date(user.createdAt))
    : "نامشخص";

  return (
    <div className={cn("space-y-2", className)}>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2 text-xs">
        <div className="flex items-center gap-1.5 p-2 rounded-xl bg-slate-50">
          <LuPhone className="size-3.5 text-slate-400 shrink-0" />
          <span className="text-slate-500">شماره موبایل:</span>
          <span className="font-bold font-dana ss02 text-slate-800 mr-auto" dir="ltr">
            {toPersianDigits(user.phone)}
          </span>
        </div>

        <div className="flex items-center gap-1.5 p-2 rounded-xl bg-slate-50">
          <LuMail className="size-3.5 text-slate-400 shrink-0" />
          <span className="text-slate-500">پست الکترونیک:</span>
          <span className="font-semibold text-slate-700 mr-auto truncate max-w-[130px]" dir="ltr">
            {user.email || "ثبت‌نشده"}
          </span>
        </div>

        <div className="flex items-center gap-1.5 p-2 rounded-xl bg-slate-50">
          <LuCalendar className="size-3.5 text-slate-400 shrink-0" />
          <span className="text-slate-500">تاریخ عضویت:</span>
          <span className="font-bold text-slate-800 font-dana ss02 mr-auto">
            {registrationDate}
          </span>
        </div>

        <div className="flex items-center gap-1.5 p-2 rounded-xl bg-slate-50">
          <LuIdCard className="size-3.5 text-slate-400 shrink-0" />
          <span className="text-slate-500">سطح دسترسی:</span>
          <span className="font-bold text-slate-800 mr-auto">
            {ROLE_LABELS[user.role]}
          </span>
        </div>
      </div>
    </div>
  );
};

import { LuKeyRound, LuShieldAlert } from "react-icons/lu";
import { Input, Card, CardHeader, CardTitle, CardContent } from "@/components/ui";
import { cn } from "@/lib/utils";
import type { UserProfileSecurityFormProps } from "@/types";

export const UserProfileSecurityForm = ({
  register,
  errors,
  className,
}: UserProfileSecurityFormProps) => {
  return (
    <Card className={cn("border border-slate-100 shadow-xs", className)} dir="rtl">
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="size-8 rounded-xl bg-slate-100 text-slate-700 flex items-center justify-center shrink-0">
              <LuKeyRound className="size-4" />
            </div>
            <CardTitle className="text-base font-bold text-slate-800">
              تغییر رمز عبور
            </CardTitle>
          </div>
          <span className="text-[11px] font-medium text-slate-400 bg-slate-50 border border-slate-100 px-2.5 py-1 rounded-lg">
            اختیاری
          </span>
        </div>
      </CardHeader>

      <CardContent className="space-y-4 pt-1">
        <div className="p-3 rounded-xl bg-amber-50/70 border border-amber-200/60 flex items-start gap-2.5">
          <LuShieldAlert className="size-4 text-amber-600 shrink-0 mt-0.5" />
          <p className="text-xs text-amber-800 leading-relaxed font-medium">
            تنها در صورتی که تمایل به تغییر رمز عبور دارید فیلدهای زیر را تکمیل کنید. در غیر این صورت فیلدها را خالی رها نمایید.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="space-y-1.5">
            <label htmlFor="currentPassword" className="text-xs font-semibold text-slate-700">
              رمز عبور فعلی
            </label>
            <Input
              id="currentPassword"
              type="password"
              placeholder="••••••••"
              dir="ltr"
              {...register("currentPassword")}
              aria-invalid={Boolean(errors.currentPassword)}
              className={cn(
                errors.currentPassword && "border-rose-400 focus-visible:ring-rose-200"
              )}
            />
            {errors.currentPassword && (
              <p className="text-xs text-rose-500 font-medium">{errors.currentPassword.message}</p>
            )}
          </div>

          <div className="space-y-1.5">
            <label htmlFor="newPassword" className="text-xs font-semibold text-slate-700">
              رمز عبور جدید
            </label>
            <Input
              id="newPassword"
              type="password"
              placeholder="حداقل ۶ کاراکتر"
              dir="ltr"
              {...register("newPassword")}
              aria-invalid={Boolean(errors.newPassword)}
              className={cn(
                errors.newPassword && "border-rose-400 focus-visible:ring-rose-200"
              )}
            />
            {errors.newPassword && (
              <p className="text-xs text-rose-500 font-medium">{errors.newPassword.message}</p>
            )}
          </div>

          <div className="space-y-1.5">
            <label htmlFor="confirmNewPassword" className="text-xs font-semibold text-slate-700">
              تکرار رمز عبور جدید
            </label>
            <Input
              id="confirmNewPassword"
              type="password"
              placeholder="تکرار رمز جدید"
              dir="ltr"
              {...register("confirmNewPassword")}
              aria-invalid={Boolean(errors.confirmNewPassword)}
              className={cn(
                errors.confirmNewPassword && "border-rose-400 focus-visible:ring-rose-200"
              )}
            />
            {errors.confirmNewPassword && (
              <p className="text-xs text-rose-500 font-medium">{errors.confirmNewPassword.message}</p>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

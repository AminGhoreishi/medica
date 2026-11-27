import { LuUser, LuMail, LuPhone, LuLock } from "react-icons/lu";
import { Input, Card, CardHeader, CardTitle, CardContent } from "@/components/ui";
import { toPersianDigits } from "@/utils";
import { cn } from "@/lib/utils";
import type { UserProfilePersonalFormProps } from "@/types";

export const UserProfilePersonalForm = ({
  register,
  errors,
  userPhone,
  className,
}: UserProfilePersonalFormProps) => {
  return (
    <Card className={cn("border border-slate-100 shadow-xs", className)} dir="rtl">
      <CardHeader className="pb-3">
        <div className="flex items-center gap-2">
          <div className="size-8 rounded-xl bg-slate-100 text-slate-700 flex items-center justify-center shrink-0">
            <LuUser className="size-4" />
          </div>
          <CardTitle className="text-base font-bold text-slate-800">
            مشخصات فردی و ارتباطی
          </CardTitle>
        </div>
      </CardHeader>

      <CardContent className="space-y-4 pt-1">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="space-y-1.5">
            <label htmlFor="name" className="text-xs font-semibold text-slate-700">
              نام <span className="text-rose-500">*</span>
            </label>
            <Input
              id="name"
              type="text"
              placeholder="مثال: علی"
              {...register("name")}
              aria-invalid={Boolean(errors.name)}
              className={cn(errors.name && "border-rose-400 focus-visible:ring-rose-200")}
            />
            {errors.name && (
              <p className="text-xs text-rose-500 font-medium">{errors.name.message}</p>
            )}
          </div>

          <div className="space-y-1.5">
            <label htmlFor="lastName" className="text-xs font-semibold text-slate-700">
              نام خانوادگی <span className="text-rose-500">*</span>
            </label>
            <Input
              id="lastName"
              type="text"
              placeholder="مثال: محمدی"
              {...register("lastName")}
              aria-invalid={Boolean(errors.lastName)}
              className={cn(errors.lastName && "border-rose-400 focus-visible:ring-rose-200")}
            />
            {errors.lastName && (
              <p className="text-xs text-rose-500 font-medium">{errors.lastName.message}</p>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="space-y-1.5">
            <div className="flex items-center justify-between">
              <label htmlFor="phone" className="text-xs font-semibold text-slate-700">
                شماره موبایل
              </label>
              <span className="text-[11px] text-slate-400 flex items-center gap-1">
                <LuLock className="size-3" /> غیرقابل ویرایش
              </span>
            </div>
            <div className="relative">
              <Input
                id="phone"
                type="text"
                value={toPersianDigits(userPhone)}
                readOnly
                disabled
                dir="ltr"
                className="bg-slate-50 text-slate-500 font-dana ss02 pl-9 cursor-not-allowed border-slate-200"
              />
              <LuPhone className="size-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            </div>
          </div>

          <div className="space-y-1.5">
            <label htmlFor="email" className="text-xs font-semibold text-slate-700">
              پست الکترونیک (ایمیل)
            </label>
            <div className="relative">
              <Input
                id="email"
                type="email"
                placeholder="example@mail.com"
                dir="ltr"
                {...register("email")}
                aria-invalid={Boolean(errors.email)}
                className={cn(
                  "pl-9 font-sans",
                  errors.email && "border-rose-400 focus-visible:ring-rose-200"
                )}
              />
              <LuMail className="size-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            </div>
            {errors.email && (
              <p className="text-xs text-rose-500 font-medium">{errors.email.message}</p>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

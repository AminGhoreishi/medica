import Link from "next/link";
import { LuUser, LuPhone, LuMail, LuLock, LuEye, LuEyeOff } from "react-icons/lu";
import { Input } from "@/components/ui";
import type { RegisterFormFieldsProps } from "@/types";

export const RegisterFormFields = ({
  register,
  errors,
  showPassword,
  onTogglePassword,
  className,
}: RegisterFormFieldsProps) => {
  return (
    <div className={`flex flex-col gap-3.5 ${className ?? ""}`} dir="rtl">
      <div className="grid grid-cols-2 gap-3">
        <div>
          <div className="relative">
            <LuUser className="absolute right-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
            <Input
              type="text"
              placeholder="نام"
              className="pr-10 pl-3"
              {...register("firstName")}
            />
          </div>
          {errors.firstName?.message && (
            <span className="text-[11px] text-red-500 mt-1 pe-1 block">
              {errors.firstName.message}
            </span>
          )}
        </div>

        <div>
          <div className="relative">
            <LuUser className="absolute right-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
            <Input
              type="text"
              placeholder="نام خانوادگی"
              className="pr-10 pl-3"
              {...register("lastName")}
            />
          </div>
          {errors.lastName?.message && (
            <span className="text-[11px] text-red-500 mt-1 pe-1 block">
              {errors.lastName.message}
            </span>
          )}
        </div>
      </div>

      <div>
        <div className="relative">
          <LuPhone className="absolute right-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
          <Input
            type="tel"
            placeholder="شماره موبایل"
            className="pr-10 pl-3"
            {...register("phone")}
          />
        </div>
        {errors.phone?.message && (
          <span className="text-[11px] text-red-500 mt-1 pe-1 block">
            {errors.phone.message}
          </span>
        )}
      </div>

      <div>
        <div className="relative">
          <LuMail className="absolute right-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
          <Input
            type="email"
            placeholder="ایمیل (اختیاری)"
            className="pr-10 pl-3"
            {...register("email")}
          />
        </div>
        {errors.email?.message && (
          <span className="text-[11px] text-red-500 mt-1 pe-1 block">
            {errors.email.message}
          </span>
        )}
      </div>

      <div>
        <div className="relative">
          <LuLock className="absolute right-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
          <Input
            type={showPassword ? "text" : "password"}
            placeholder="رمز عبور"
            className="pr-10 pl-10"
            {...register("password")}
          />
          <button
            type="button"
            onClick={onTogglePassword}
            aria-label={showPassword ? "پنهان کردن رمز" : "نمایش رمز"}
            className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 cursor-pointer"
          >
            {showPassword ? <LuEyeOff className="w-4 h-4" /> : <LuEye className="w-4 h-4" />}
          </button>
        </div>
        {errors.password?.message ? (
          <span className="text-[11px] text-red-500 mt-1 pe-1 block">
            {errors.password.message}
          </span>
        ) : (
          <span className="text-[10px] text-slate-400 mt-1 pe-1 block">
            حداقل ۸ کاراکتر شامل حروف انگلیسی و عدد
          </span>
        )}
      </div>

      <div>
        <label className="flex items-center gap-2 cursor-pointer select-none">
          <input
            type="checkbox"
            {...register("acceptTerms")}
            className="w-4 h-4 rounded border-slate-300 text-blue-600 accent-blue-600 cursor-pointer"
          />
          <span className="text-xs text-slate-600">
            من با{" "}
            <Link href="/terms" className="text-blue-600 hover:text-blue-700 font-medium">
              قوانین و مقررات
            </Link>{" "}
            موافقم
          </span>
        </label>
        {errors.acceptTerms?.message && (
          <span className="text-[11px] text-red-500 mt-1 pe-1 block">
            {errors.acceptTerms.message}
          </span>
        )}
      </div>
    </div>
  );
};

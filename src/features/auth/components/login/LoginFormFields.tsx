import { LuUser, LuLock, LuEye, LuEyeOff } from "react-icons/lu";
import { Input } from "@/components/ui";
import type { LoginFormFieldsProps } from "@/types";

export const LoginFormFields = ({
  register,
  errors,
  showPassword,
  onTogglePassword,
  className,
}: LoginFormFieldsProps) => {
  return (
    <div className={`flex flex-col gap-3.5 ${className ?? ""}`} dir="rtl">
      <div>
        <div className="relative">
          <LuUser className="absolute right-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
          <Input
            type="text"
            placeholder="شماره موبایل یا ایمیل"
            className="pr-10 pl-3"
            {...register("identifier")}
          />
        </div>
        {errors.identifier?.message && (
          <span className="text-[11px] text-red-500 mt-1 pe-1 block">
            {errors.identifier.message}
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
        {errors.password?.message && (
          <span className="text-[11px] text-red-500 mt-1 pe-1 block">
            {errors.password.message}
          </span>
        )}
      </div>
    </div>
  );
};

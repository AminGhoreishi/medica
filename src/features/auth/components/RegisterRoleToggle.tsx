import { LuStethoscope, LuUser } from "react-icons/lu";
import type { RegisterRoleToggleProps } from "@/types";

export const RegisterRoleToggle = ({
  selectedRole,
  onRoleChange,
  className,
}: RegisterRoleToggleProps) => {
  return (
    <div
      className={`grid grid-cols-2 p-1 bg-slate-50/80 rounded-2xl border border-slate-200/80 gap-1.5 ${
        className ?? ""
      }`}
      dir="rtl"
      role="radiogroup"
      aria-label="نوع حساب کاربری"
    >
      <button
        type="button"
        role="radio"
        aria-checked={selectedRole === "doctor"}
        onClick={() => onRoleChange("doctor")}
        className={`flex items-center justify-center gap-2 py-2 px-3 rounded-xl text-xs sm:text-sm font-medium transition-all duration-200 cursor-pointer ${
          selectedRole === "doctor"
            ? "bg-blue-50 border border-blue-200 text-blue-600 shadow-2xs"
            : "text-slate-600 hover:text-slate-900 border border-transparent"
        }`}
      >
        <LuStethoscope className="w-4 h-4 shrink-0 text-blue-500" />
        <span>ثبت نام پزشک</span>
      </button>

      <button
        type="button"
        role="radio"
        aria-checked={selectedRole === "patient"}
        onClick={() => onRoleChange("patient")}
        className={`flex items-center justify-center gap-2 py-2 px-3 rounded-xl text-xs sm:text-sm font-medium transition-all duration-200 cursor-pointer ${
          selectedRole === "patient"
            ? "bg-blue-50 border border-blue-200 text-blue-600 shadow-2xs"
            : "text-slate-600 hover:text-slate-900 border border-transparent"
        }`}
      >
        <LuUser className="w-4 h-4 shrink-0 text-slate-500" />
        <span>ثبت نام بیمار</span>
      </button>
    </div>
  );
};

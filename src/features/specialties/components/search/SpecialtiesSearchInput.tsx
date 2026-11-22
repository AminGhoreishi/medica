import { LuSearch, LuX } from "react-icons/lu";
import type { SpecialtiesSearchInputProps } from "@/types";

export const SpecialtiesSearchInput = ({
  value,
  onChange,
}: SpecialtiesSearchInputProps) => {
  return (
    <div className="relative w-full max-w-xl mx-auto">
      <div className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400">
        <LuSearch className="w-5 h-5 text-[#0096a6]" />
      </div>

      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="جستجوی نام تخصص یا علائم (مثال: قلب، پوست، دندان، سردرد...)"
        className="w-full bg-white border border-slate-200/90 rounded-2xl pr-12 pl-11 py-3.5 sm:py-4 text-xs sm:text-sm text-slate-800 placeholder:text-slate-400 shadow-xs focus:outline-hidden focus:border-[#0096a6] focus:ring-2 focus:ring-[#0096a6]/20 transition-all"
        dir="rtl"
      />

      {value && (
        <button
          type="button"
          onClick={() => onChange("")}
          className="absolute left-3.5 top-1/2 -translate-y-1/2 w-7 h-7 flex items-center justify-center rounded-full text-slate-400 hover:text-slate-600 hover:bg-slate-100 transition-colors"
          aria-label="پاک کردن جستجو"
        >
          <LuX className="w-4 h-4" />
        </button>
      )}
    </div>
  );
};

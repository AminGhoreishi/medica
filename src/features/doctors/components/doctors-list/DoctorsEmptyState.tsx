import { LuUserSearch } from "react-icons/lu";
import type { DoctorsEmptyStateProps } from "@/types";

export const DoctorsEmptyState = ({ className }: DoctorsEmptyStateProps) => {
  return (
    <div
      className={`bg-white rounded-3xl border border-slate-100 p-12 text-center flex flex-col items-center justify-center gap-3 ${
        className ?? ""
      }`}
    >
      <div className="w-16 h-16 rounded-full bg-slate-100 text-slate-400 flex items-center justify-center">
        <LuUserSearch className="w-8 h-8" />
      </div>
      <span className="text-slate-800 font-bold text-base">پزشکی با این مشخصات یافت نشد</span>
      <p className="text-xs text-slate-400 max-w-sm">
        لطفاً فیلتر تخصص یا عبارت جستجوی خود را تغییر دهید تا نتایج بیشتری نمایش داده شود.
      </p>
    </div>
  );
};

import { LuSearchX, LuRotateCcw } from "react-icons/lu";
import { SpecialtyCard } from "../card";
import type { SpecialtiesGridProps } from "@/types";

export const SpecialtiesGrid = ({
  specialties,
  onResetFilters,
}: SpecialtiesGridProps) => {
  if (specialties.length === 0) {
    return (
      <div className="bg-white rounded-3xl border border-dashed border-slate-200 p-8 sm:p-12 flex flex-col items-center text-center">
        <div className="w-16 h-16 rounded-full bg-slate-100 flex items-center justify-center text-slate-400 mb-4">
          <LuSearchX className="w-8 h-8" />
        </div>
        <h3 className="text-base sm:text-lg font-bold text-slate-800 mb-1">
          تخصصی با این مشخصات یافت نشد
        </h3>
        <p className="text-xs sm:text-sm text-slate-500 max-w-md mb-6 leading-relaxed">
          می‌توانید کلمه جستجو شده را بررسی کرده یا فیلتر دسته‌بندی و الفبا را حذف کنید.
        </p>
        <button
          type="button"
          onClick={onResetFilters}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#0096a6] text-white text-xs sm:text-sm font-semibold hover:bg-[#007d8a] transition-colors cursor-pointer shadow-xs"
        >
          <LuRotateCcw className="w-4 h-4" />
          <span>مشاهده همه تخصص‌ها</span>
        </button>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-center justify-between text-xs text-slate-500 px-1">
        <span>
          نمایش{" "}
          <strong className="text-slate-800 font-bold font-dana ss02">
            {specialties.length}
          </strong>{" "}
          تخصص
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
        {specialties.map((specialty) => (
          <SpecialtyCard key={specialty.id} specialty={specialty} />
        ))}
      </div>
    </div>
  );
};

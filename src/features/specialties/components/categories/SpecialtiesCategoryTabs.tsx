import type { SpecialtiesCategoryTabsProps } from "@/types";

export const SpecialtiesCategoryTabs = ({
  categories,
  selectedCategory,
  onSelectCategory,
}: SpecialtiesCategoryTabsProps) => {
  return (
    <div className="w-full flex items-center justify-start sm:justify-center overflow-x-auto no-scrollbar py-2 gap-2">
      {categories.map((cat) => {
        const isSelected = selectedCategory === cat.key;
        return (
          <button
            key={cat.key}
            type="button"
            onClick={() => onSelectCategory(cat.key)}
            className={`shrink-0 px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all duration-200 cursor-pointer ${
              isSelected
                ? "bg-[#0096a6] text-white shadow-md shadow-[#0096a6]/20 scale-102"
                : "bg-white text-slate-600 hover:text-slate-900 hover:bg-slate-50 border border-slate-200/80"
            }`}
          >
            {cat.label}
          </button>
        );
      })}
    </div>
  );
};

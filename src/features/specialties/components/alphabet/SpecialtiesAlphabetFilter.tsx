import type { SpecialtiesAlphabetFilterProps } from "@/types";

export const SpecialtiesAlphabetFilter = ({
  letters,
  selectedLetter,
  onSelectLetter,
}: SpecialtiesAlphabetFilterProps) => {
  return (
    <div className="w-full flex items-center justify-between gap-1 overflow-x-auto no-scrollbar py-2 border-y border-slate-100 bg-slate-50/50 rounded-2xl px-3">
      <span className="text-xs font-bold text-slate-400 shrink-0 ml-2">فهرست الفبایی:</span>
      <div className="flex items-center gap-1">
        {letters.map((letter) => {
          const isSelected = selectedLetter === letter;
          return (
            <button
              key={letter}
              type="button"
              onClick={() => onSelectLetter(letter)}
              className={`min-w-7 h-7 px-2 rounded-lg text-xs font-semibold transition-all duration-150 cursor-pointer ${
                isSelected
                  ? "bg-[#163a50] text-white shadow-xs font-bold"
                  : "text-slate-600 hover:bg-slate-200/60 hover:text-slate-900"
              }`}
            >
              {letter}
            </button>
          );
        })}
      </div>
    </div>
  );
};

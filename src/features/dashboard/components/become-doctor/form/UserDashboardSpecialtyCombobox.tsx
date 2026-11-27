"use client";

import { useState } from "react";
import { LuCheck, LuChevronsUpDown, LuSearch, LuStethoscope } from "react-icons/lu";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui";
import { BECOME_DOCTOR_SPECIALTY_OPTIONS } from "../../../constants";
import type { UserDashboardSpecialtyComboboxProps } from "@/types";

export const UserDashboardSpecialtyCombobox = ({
  value,
  onChange,
  error,
  className,
}: UserDashboardSpecialtyComboboxProps) => {
  const [open, setOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  const selectedOption = BECOME_DOCTOR_SPECIALTY_OPTIONS.find((item) => item.id === value);

  const filteredOptions = BECOME_DOCTOR_SPECIALTY_OPTIONS.filter((item) =>
    item.name.toLowerCase().includes(searchQuery.trim().toLowerCase())
  );

  const handleSelect = (id: string) => {
    onChange(id);
    setOpen(false);
    setSearchQuery("");
  };

  return (
    <div className={`flex flex-col gap-1.5 ${className ?? ""}`} dir="rtl">
      <label className="text-xs font-semibold text-slate-700 flex items-center gap-1.5">
        <LuStethoscope className="size-3.5 text-slate-400" />
        تخصص اصلی
      </label>

      <Popover open={open} onOpenChange={setOpen}>
        <PopoverTrigger asChild>
          <button
            type="button"
            role="combobox"
            aria-expanded={open}
            aria-controls="specialty-combobox-list"
            className={`w-full flex items-center justify-between h-10 rounded-xl border bg-white px-3 py-2 text-xs sm:text-sm text-slate-800 transition-all cursor-pointer select-none ${
              error
                ? "border-rose-400 focus:outline-none focus:ring-2 focus:ring-rose-100"
                : open
                ? "border-[#0096a6] ring-2 ring-cyan-100"
                : "border-slate-200 hover:border-slate-300 focus:outline-none focus:border-[#0096a6] focus:ring-2 focus:ring-cyan-100"
            }`}
          >
            <span className={selectedOption ? "font-medium text-slate-800" : "text-slate-400"}>
              {selectedOption ? selectedOption.name : "انتخاب تخصص پزشکی..."}
            </span>
            <LuChevronsUpDown className="size-4 shrink-0 text-slate-400" />
          </button>
        </PopoverTrigger>

        <PopoverContent
          align="start"
          sideOffset={6}
          className="w-[var(--radix-popover-trigger-width)] min-w-[300px] p-2 rounded-2xl bg-white border border-slate-100 shadow-xl"
          dir="rtl"
        >
          <div className="flex items-center gap-2 px-2.5 py-1.5 mb-1.5 rounded-xl bg-slate-50 border border-slate-100">
            <LuSearch className="size-3.5 text-slate-400 shrink-0" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="جستجوی تخصص (مثال: قلب، مغز، پوست...)"
              className="w-full bg-transparent text-xs text-slate-800 placeholder:text-slate-400 outline-none"
            />
          </div>

          <div id="specialty-combobox-list" className="flex flex-col gap-0.5 max-h-56 overflow-y-auto overscroll-contain">
            {filteredOptions.length === 0 ? (
              <div className="py-4 text-center text-xs text-slate-400">
                تخصصی با این عنوان یافت نشد.
              </div>
            ) : (
              filteredOptions.map((item) => {
                const isSelected = item.id === value;

                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleSelect(item.id)}
                    className={`w-full flex items-center justify-between py-2 px-2.5 rounded-xl text-xs sm:text-sm transition-colors cursor-pointer text-right ${
                      isSelected
                        ? "bg-cyan-50 text-[#0096a6] font-bold"
                        : "text-slate-700 hover:bg-slate-50 hover:text-slate-900 font-medium"
                    }`}
                  >
                    <span>{item.name}</span>
                    {isSelected && <LuCheck className="size-4 text-[#0096a6] shrink-0" />}
                  </button>
                );
              })
            )}
          </div>
        </PopoverContent>
      </Popover>

      {error && (
        <span className="text-[11px] font-medium text-rose-500">{error}</span>
      )}
    </div>
  );
};

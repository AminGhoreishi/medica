"use client";

import { useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { LuArrowLeftRight, LuCheck } from "react-icons/lu";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui";
import { DOCTORS_SORT_OPTIONS } from "../../constants/doctors.constants";
import type { DoctorsSortComboboxProps } from "@/types";

export const DoctorsSortCombobox = ({
  className,
}: DoctorsSortComboboxProps) => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [open, setOpen] = useState(false);

  const currentSort = searchParams.get("sort") ?? "most-visited";
  const activeOption =
    DOCTORS_SORT_OPTIONS.find((option) => option.value === currentSort) ??
    DOCTORS_SORT_OPTIONS[0];

  const handleSelectOption = (value: string) => {
    const params = new URLSearchParams(searchParams.toString());
    if (value && value !== "most-visited") {
      params.set("sort", value);
    } else {
      params.delete("sort");
    }
    router.push(`/doctors?${params.toString()}`);
    setOpen(false);
  };

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <button
          type="button"
          aria-expanded={open}
          className={`inline-flex items-center gap-2 bg-white rounded-full py-2 px-3.5 sm:px-4 border border-slate-200/90 hover:border-slate-300 shadow-xs transition-all text-xs sm:text-sm cursor-pointer select-none ${
            className ?? ""
          }`}
          dir="rtl"
        >
          <span className="text-slate-500 font-medium">مرتب‌سازی بر اساس:</span>
          <span className="w-px h-3.5 sm:h-4 bg-slate-200 shrink-0 mx-0.5" />
          <span className="font-bold text-slate-800">
            {activeOption?.label}
          </span>
          <LuArrowLeftRight className="w-4 h-4 text-blue-600 shrink-0 mr-1" />
        </button>
      </PopoverTrigger>

      <PopoverContent
        align="start"
        className="w-48 p-1.5 rounded-2xl bg-white border border-slate-100 shadow-xl"
        dir="rtl"
      >
        <div className="flex flex-col gap-1">
          {DOCTORS_SORT_OPTIONS.map((option) => {
            const isSelected = activeOption?.value === option.value;

            return (
              <button
                key={option.value}
                type="button"
                onClick={() => handleSelectOption(option.value)}
                className={`w-full flex items-center justify-between py-2 px-3 rounded-xl text-xs sm:text-sm font-medium transition-colors cursor-pointer ${
                  isSelected
                    ? "bg-blue-50 text-blue-600 font-bold"
                    : "text-slate-700 hover:bg-slate-50 hover:text-blue-600"
                }`}
              >
                <span>{option.label}</span>
                {isSelected && <LuCheck className="w-4 h-4 text-blue-600" />}
              </button>
            );
          })}
        </div>
      </PopoverContent>
    </Popover>
  );
};


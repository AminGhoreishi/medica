"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { LuMapPin, LuChevronDown, LuSearch } from "react-icons/lu";
import type { FormEvent } from "react";
import type { SearchFilterState, SearchOption } from "@/types";

const CITY_OPTIONS: readonly SearchOption[] = [
  { label: "شهر", value: "" },
  { label: "تهران", value: "tehran" },
  { label: "مشهد", value: "mashhad" },
  { label: "اصفهان", value: "isfahan" },
  { label: "شیراز", value: "shiraz" },
  { label: "تبریز", value: "tabriz" },
];

const SPECIALTY_OPTIONS: readonly SearchOption[] = [
  { label: "تخصص", value: "" },
  { label: "قلب و عروق", value: "cardiology" },
  { label: "پوست، مو و زیبایی", value: "dermatology" },
  { label: "داخلی", value: "internal" },
  { label: "دندانپزشکی", value: "dentistry" },
  { label: "زنان و زایمان", value: "gynecology" },
  { label: "ارتوپدی", value: "orthopedics" },
];

const INSURANCE_OPTIONS: readonly SearchOption[] = [
  { label: "بیمه", value: "" },
  { label: "تأمین اجتماعی", value: "tamin" },
  { label: "بیمه سلامت", value: "salamat" },
  { label: "نیروهای مسلح", value: "armed-forces" },
  { label: "بیمه ایران", value: "iran" },
  { label: "بیمه دی", value: "day" },
];

export const HeroSearchBar = () => {
  const router = useRouter();

  const [filters, setFilters] = useState<SearchFilterState>({
    query: "",
    city: "",
    specialty: "",
    insurance: "",
  });

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const params = new URLSearchParams();
    if (filters.query.trim()) params.set("q", filters.query.trim());
    if (filters.city) params.set("city", filters.city);
    if (filters.specialty) params.set("specialty", filters.specialty);
    if (filters.insurance) params.set("insurance", filters.insurance);

    router.push(`/doctors?${params.toString()}`);
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="w-full bg-white rounded-2xl lg:rounded-3xl p-3 sm:p-4 shadow-xl shadow-slate-200/50 border border-slate-200/70"
      dir="rtl"
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-3 items-center">
        <div className="lg:col-span-4 relative flex items-center border border-slate-200/90 rounded-xl px-3.5 py-3 bg-white hover:border-slate-300 focus-within:border-[#0096a6] focus-within:ring-2 focus-within:ring-[#0096a6]/10 transition-all">
          <LuMapPin className="w-5 h-5 text-slate-400 shrink-0 ml-2.5" />
          <input
            type="text"
            value={filters.query}
            onChange={(e) =>
              setFilters((prev) => ({ ...prev, query: e.target.value }))
            }
            placeholder="نام پزشک یا مرکز درمانی"
            className="w-full bg-transparent text-sm text-slate-800 placeholder:text-slate-400 outline-none"
          />
        </div>

        <div className="lg:col-span-2 relative flex items-center border border-slate-200/90 rounded-xl px-3.5 py-3 bg-white hover:border-slate-300 focus-within:border-[#0096a6] transition-all">
          <select
            value={filters.city}
            onChange={(e) =>
              setFilters((prev) => ({ ...prev, city: e.target.value }))
            }
            className="w-full bg-transparent text-sm text-slate-700 outline-none cursor-pointer appearance-none pl-6"
          >
            {CITY_OPTIONS.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
          <LuChevronDown className="w-4 h-4 text-slate-400 pointer-events-none absolute left-3.5" />
        </div>

        <div className="lg:col-span-2 relative flex items-center border border-slate-200/90 rounded-xl px-3.5 py-3 bg-white hover:border-slate-300 focus-within:border-[#0096a6] transition-all">
          <select
            value={filters.specialty}
            onChange={(e) =>
              setFilters((prev) => ({ ...prev, specialty: e.target.value }))
            }
            className="w-full bg-transparent text-sm text-slate-700 outline-none cursor-pointer appearance-none pl-6"
          >
            {SPECIALTY_OPTIONS.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
          <LuChevronDown className="w-4 h-4 text-slate-400 pointer-events-none absolute left-3.5" />
        </div>

        <div className="lg:col-span-2 relative flex items-center border border-slate-200/90 rounded-xl px-3.5 py-3 bg-white hover:border-slate-300 focus-within:border-[#0096a6] transition-all">
          <select
            value={filters.insurance}
            onChange={(e) =>
              setFilters((prev) => ({ ...prev, insurance: e.target.value }))
            }
            className="w-full bg-transparent text-sm text-slate-700 outline-none cursor-pointer appearance-none pl-6"
          >
            {INSURANCE_OPTIONS.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
          <LuChevronDown className="w-4 h-4 text-slate-400 pointer-events-none absolute left-3.5" />
        </div>

        <div className="sm:col-span-2 lg:col-span-2">
          <button
            type="submit"
            className="w-full flex items-center justify-center gap-2 bg-[#f97316] hover:bg-[#ea580c] active:scale-98 text-white font-bold text-sm sm:text-base py-3 px-6 rounded-xl shadow-md hover:shadow-lg transition-all cursor-pointer"
          >
            <LuSearch className="w-5 h-5 shrink-0" />
            <span>جستجو</span>
          </button>
        </div>
      </div>
    </form>
  );
};

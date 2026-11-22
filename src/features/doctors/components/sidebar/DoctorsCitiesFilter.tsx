"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { LuMapPin } from "react-icons/lu";
import { DOCTORS_CITIES } from "../../constants/doctors.constants";
import type { DoctorsCitiesFilterProps } from "@/types";

export const DoctorsCitiesFilter = ({ className }: DoctorsCitiesFilterProps) => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const activeCity = searchParams.get("city") ?? "";

  const handleSelectCity = (slug: string) => {
    const params = new URLSearchParams(searchParams.toString());
    params.delete("page");
    if (slug) {
      params.set("city", slug);
    } else {
      params.delete("city");
    }
    router.push(`/doctors?${params.toString()}`);
  };

  return (
    <div
      className={`w-full bg-white rounded-3xl border border-slate-100 shadow-[0_4px_24px_rgba(0,0,0,0.04)] p-4 flex flex-col gap-3 ${
        className ?? ""
      }`}
      dir="rtl"
    >
      <div className="flex items-center justify-between pb-3 border-b border-slate-100">
        <div className="flex items-center gap-2">
          <LuMapPin className="w-5 h-5 text-blue-500 shrink-0" />
          <h3 className="text-sm font-bold text-slate-800">فیلتر شهر</h3>
        </div>
        {activeCity && (
          <button
            type="button"
            onClick={() => handleSelectCity("")}
            className="text-[11px] text-blue-600 hover:underline cursor-pointer font-medium"
          >
            حذف فیلتر
          </button>
        )}
      </div>

      <div className="flex flex-wrap gap-2 pt-1">
        {DOCTORS_CITIES.map((city) => {
          const isActive =
            activeCity === city.slug || (city.slug === "" && !activeCity);

          return (
            <button
              key={city.id}
              type="button"
              onClick={() => handleSelectCity(city.slug)}
              className={`text-xs px-3.5 py-2 rounded-xl transition-all cursor-pointer font-medium ${
                isActive
                  ? "bg-[#0066cc] text-white font-bold shadow-xs hover:bg-[#005bb8]"
                  : "bg-slate-50 text-slate-700 hover:bg-slate-100 hover:text-[#0066cc] border border-slate-100"
              }`}
            >
              {city.name}
            </button>
          );
        })}
      </div>
    </div>
  );
};

"use client";

import { useSearchParams } from "next/navigation";
import { LuUserSearch } from "react-icons/lu";
import { DoctorsCard } from "./DoctorsCard";
import { DoctorsSortCombobox } from "./DoctorsSortCombobox";
import {
  MOCK_DOCTORS_LIST,
  DOCTORS_SPECIALTIES,
} from "../../constants/doctors.constants";
import type { DoctorsListProps } from "@/types";

export const DoctorsList = ({ className }: DoctorsListProps) => {
  const searchParams = useSearchParams();
  const specialtySlug = searchParams.get("specialty") ?? "";
  const query = (searchParams.get("q") ?? "").trim().toLowerCase();
  const sort = searchParams.get("sort") ?? "most-visited";

  const currentSpecialty = DOCTORS_SPECIALTIES.find(
    (item) => item.slug === specialtySlug
  );

  const filteredDoctors = MOCK_DOCTORS_LIST.filter((doctor) => {
    const matchesSpecialty =
      !specialtySlug ||
      specialtySlug === "all" ||
      doctor.specialtySlug === specialtySlug;

    const matchesQuery =
      !query ||
      doctor.name.toLowerCase().includes(query) ||
      doctor.specialty.toLowerCase().includes(query) ||
      doctor.location.toLowerCase().includes(query);

    return matchesSpecialty && matchesQuery;
  });

  const sortedDoctors = [...filteredDoctors].sort((a, b) => {
    if (sort === "highest-rated") {
      return parseFloat(b.rating) - parseFloat(a.rating);
    }
    if (sort === "most-reviews") {
      return parseInt(b.reviewCount) - parseInt(a.reviewCount);
    }
    if (sort === "earliest") {
      const aIsToday = a.firstAvailableDate.includes("امروز");
      const bIsToday = b.firstAvailableDate.includes("امروز");
      if (aIsToday && !bIsToday) return -1;
      if (!aIsToday && bIsToday) return 1;
      return 0;
    }
    return 0;
  });

  return (
    <div className={`flex flex-col gap-5 w-full ${className ?? ""}`} dir="rtl">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-200/80">
        <div className="flex items-center gap-2">
          <h2 className="text-base sm:text-lg font-bold text-slate-900">
            {currentSpecialty && currentSpecialty.slug
              ? `پزشکان ${currentSpecialty.name}`
              : "لیست تمام پزشکان"}
          </h2>
          <span className="text-xs bg-blue-50 text-blue-600 font-bold px-2.5 py-0.5 rounded-full">
            {sortedDoctors.length} پزشک
          </span>
        </div>

        <DoctorsSortCombobox />
      </div>

      {sortedDoctors.length === 0 ? (
        <div className="bg-white rounded-3xl border border-slate-100 p-12 text-center flex flex-col items-center justify-center gap-3">
          <div className="w-16 h-16 rounded-full bg-slate-100 text-slate-400 flex items-center justify-center">
            <LuUserSearch className="w-8 h-8" />
          </div>
          <span className="text-slate-800 font-bold text-base">
            پزشکی با این مشخصات یافت نشد
          </span>
          <p className="text-xs text-slate-400 max-w-sm">
            لطفاً فیلتر تخصص یا عبارت جستجوی خود را تغییر دهید تا نتایج بیشتری
            نمایش داده شود.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">
          {sortedDoctors.map((doctor) => (
            <DoctorsCard key={doctor.id} doctor={doctor} />
          ))}
        </div>
      )}
    </div>
  );
};

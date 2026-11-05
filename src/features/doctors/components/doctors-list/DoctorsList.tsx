"use client";

import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { LuUserSearch } from "react-icons/lu";
import { DoctorsCard } from "./DoctorsCard";
import { DoctorsCardSkeleton } from "./DoctorsCardSkeleton";
import { DoctorsSortCombobox } from "./DoctorsSortCombobox";
import { DOCTORS_SPECIALTIES } from "../../constants/doctors.constants";
import type {
  DoctorsListProps,
  DoctorListingItem,
  DoctorsApiResponse,
} from "@/types";

export const DoctorsList = ({ className }: DoctorsListProps) => {
  const searchParams = useSearchParams();
  const specialtySlug = searchParams.get("specialty") ?? "";

  const [doctors, setDoctors] = useState<DoctorListingItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const currentSpecialty = DOCTORS_SPECIALTIES.find(
    (item) => item.slug === specialtySlug
  );

  useEffect(() => {
    const controller = new AbortController();

    const fetchDoctors = async () => {
      try {
        setIsLoading(true);
        setError(null);

        const response = await fetch(`/api/doctors?${searchParams.toString()}`, {
          signal: controller.signal,
        });

        if (!response.ok) {
          throw new Error("خطا در دریافت لیست پزشکان");
        }

        const json: DoctorsApiResponse = await response.json();
        if (json.success) {
          setDoctors(json.data);
        }
      } catch (err) {
        if ((err as Error).name !== "AbortError") {
          setError("خطایی در بارگذاری اطلاعات رخ داد.");
        }
      } finally {
        setIsLoading(false);
      }
    };

    fetchDoctors();

    return () => {
      controller.abort();
    };
  }, [searchParams]);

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
            {isLoading ? "..." : `${doctors.length} پزشک`}
          </span>
        </div>

        <DoctorsSortCombobox />
      </div>

      {isLoading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">
          {Array.from({ length: 6 }).map((_, index) => (
            <DoctorsCardSkeleton key={index} />
          ))}
        </div>
      ) : error ? (
        <div className="bg-white rounded-3xl border border-red-100 p-12 text-center flex flex-col items-center justify-center gap-3">
          <span className="text-red-500 font-bold text-base">{error}</span>
        </div>
      ) : doctors.length === 0 ? (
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
          {doctors.map((doctor) => (
            <DoctorsCard
              key={doctor._id ?? doctor.id ?? doctor.slug}
              doctor={doctor}
            />
          ))}
        </div>
      )}
    </div>
  );
};

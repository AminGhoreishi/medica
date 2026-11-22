"use client";

import { useRouter } from "next/navigation";
import { useForm, Controller } from "react-hook-form";
import { LuMapPin, LuSearch } from "react-icons/lu";
import { Button, Input } from "@/components/ui";
import { HeroSearchSelectField } from "./HeroSearchSelectField";
import {
  CITY_OPTIONS,
  SPECIALTY_OPTIONS,
  INSURANCE_OPTIONS,
} from "../../constants/hero-search.constants";
import type { SearchFilterState } from "@/types";

export const HeroSearchBar = () => {
  const router = useRouter();

  const { register, handleSubmit, control } = useForm<SearchFilterState>({
    defaultValues: {
      query: "",
      city: "",
      specialty: "",
      insurance: "",
    },
  });

  const onSubmit = (data: SearchFilterState) => {
    const params = new URLSearchParams();
    const query = data.query.trim();
    if (query) params.set("q", query);
    if (data.city && data.city !== "all") params.set("city", data.city);
    if (data.specialty && data.specialty !== "all") params.set("specialty", data.specialty);
    if (data.insurance && data.insurance !== "all") params.set("insurance", data.insurance);

    router.push(`/doctors?${params.toString()}`);
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="w-full bg-white rounded-2xl lg:rounded-3xl p-3 sm:p-4 shadow-xl shadow-slate-200/50 border border-slate-200/70"
      dir="rtl"
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-3 items-center">
        <div className="lg:col-span-4 relative flex items-center">
          <LuMapPin className="absolute right-3.5 w-5 h-5 text-slate-400 shrink-0 pointer-events-none z-10" />
          <Input
            type="text"
            placeholder="نام پزشک یا مرکز درمانی"
            className="h-12 pr-11 pl-3.5 rounded-xl border-slate-200/90 text-sm focus-visible:border-[#0096a6] focus-visible:ring-[#0096a6]/15"
            {...register("query")}
          />
        </div>

        <div className="lg:col-span-2">
          <Controller
            name="city"
            control={control}
            render={({ field }) => (
              <HeroSearchSelectField
                value={field.value}
                placeholder="شهر"
                options={CITY_OPTIONS}
                onChange={field.onChange}
              />
            )}
          />
        </div>

        <div className="lg:col-span-2">
          <Controller
            name="specialty"
            control={control}
            render={({ field }) => (
              <HeroSearchSelectField
                value={field.value}
                placeholder="تخصص"
                options={SPECIALTY_OPTIONS}
                onChange={field.onChange}
              />
            )}
          />
        </div>

        <div className="lg:col-span-2">
          <Controller
            name="insurance"
            control={control}
            render={({ field }) => (
              <HeroSearchSelectField
                value={field.value}
                placeholder="بیمه"
                options={INSURANCE_OPTIONS}
                onChange={field.onChange}
              />
            )}
          />
        </div>

        <div className="sm:col-span-2 lg:col-span-2">
          <Button
            type="submit"
            className="w-full h-12 bg-[#f97316] hover:bg-[#ea580c] active:bg-[#c2410c] text-white font-bold text-sm sm:text-base rounded-xl shadow-md hover:shadow-lg transition-all"
          >
            <LuSearch className="w-5 h-5 shrink-0" />
            <span>جستجو</span>
          </Button>
        </div>
      </div>
    </form>
  );
};

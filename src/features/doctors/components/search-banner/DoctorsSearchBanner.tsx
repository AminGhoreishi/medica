"use client";

import { useState } from "react";
import Image from "next/image";
import { useRouter, useSearchParams } from "next/navigation";
import { LuSearch, LuPlus } from "react-icons/lu";
import type { FormEvent } from "react";
import type { DoctorsSearchBannerProps } from "@/types";

export const DoctorsSearchBanner = ({ className, defaultQuery = "" }: DoctorsSearchBannerProps) => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const queryParam = searchParams.get("q") ?? defaultQuery;
  const [query, setQuery] = useState(queryParam);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const params = new URLSearchParams(searchParams.toString());
    params.delete("page");
    const trimmed = query.trim();
    if (trimmed) {
      params.set("q", trimmed);
    } else {
      params.delete("q");
    }
    router.push(`/doctors?${params.toString()}`);
  };

  return (
    <section
      className={`relative w-full overflow-hidden rounded-3xl border border-[#cfe3f8] bg-gradient-to-r from-[#d9ebfc] via-[#edf5fe] to-[#e0effd] p-6 sm:p-8 lg:px-10 lg:py-6 shadow-[0_8px_30px_rgb(0,0,0,0.03)] ${
        className ?? ""
      }`}
      dir="rtl"
    >
      <div className="absolute top-4 right-1/4 text-sky-300/40 pointer-events-none select-none">
        <LuPlus className="w-8 h-8" />
      </div>
      <div className="absolute bottom-6 left-1/4 text-sky-300/35 pointer-events-none select-none">
        <LuPlus className="w-7 h-7" />
      </div>

      <div className="flex items-center justify-between gap-4 lg:gap-6 relative z-10">
        <div className="hidden lg:flex items-center justify-center shrink-0 w-48 xl:w-56">
          <Image
            src="/images/doctors-banner-doctor.png"
            alt="پزشک متخصص مدیکتو"
            width={230}
            height={250}
            priority
            className="object-contain drop-shadow-sm select-none pointer-events-none"
          />
        </div>

        <div className="flex-1 flex flex-col items-center text-center max-w-2xl mx-auto py-4">
          <h1 className="text-2xl sm:text-3xl lg:text-[34px] font-extrabold text-[#163a50] tracking-tight mb-2">
            جستجوی پزشک متخصص
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 font-medium mb-6">
            بهترین پزشکان، در حوزه‌های تخصصی مختلف، در مدیکتو
          </p>

          <form
            key={queryParam}
            onSubmit={handleSubmit}
            className="w-full bg-white rounded-full p-1.5 sm:p-2 border border-slate-200/80 shadow-md shadow-sky-900/5 flex items-center transition-all focus-within:ring-2 focus-within:ring-blue-500/20 focus-within:border-blue-400"
          >
            <LuSearch className="w-5 h-5 text-slate-400 mr-3 ml-2 shrink-0" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="نام پزشک، تخصص یا شهر را وارد کنید..."
              className="w-full bg-transparent text-xs sm:text-sm text-slate-800 placeholder:text-slate-400 outline-none"
            />
            <button
              type="submit"
              className="bg-[#0066cc] hover:bg-[#0052a3] active:bg-[#004080] text-white text-xs sm:text-sm font-semibold rounded-full px-6 sm:px-8 py-2.5 transition-colors shadow-xs shrink-0 cursor-pointer"
            >
              جستجو
            </button>
          </form>
        </div>

        <div className="hidden lg:flex items-center justify-center shrink-0 w-48 xl:w-56">
          <Image
            src="/images/doctors-banner-stethoscope.png"
            alt="تجهیزات پزشکی و نوبت‌دهی"
            width={250}
            height={230}
            priority
            className="object-contain drop-shadow-sm select-none pointer-events-none"
          />
        </div>
      </div>
    </section>
  );
};

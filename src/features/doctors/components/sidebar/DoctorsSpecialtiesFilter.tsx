"use client";

import { useRouter, useSearchParams } from "next/navigation";
import {
  LuCalendarDays,
  LuBrain,
  LuBrainCircuit,
  LuStethoscope,
  LuBaby,
  LuHeartPulse,
  LuEllipsis,
} from "react-icons/lu";
import { DOCTORS_SPECIALTIES } from "../../constants/doctors.constants";
import type {
  DoctorsSpecialtiesFilterProps,
  DoctorSpecialtyType,
} from "@/types";

const DermatologyIcon = ({ className }: { className?: string }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    aria-hidden="true"
  >
    <path d="M3 18h18" />
    <path d="M7 18c0-5 2.5-11 4-13" />
    <path d="M13 18c0-4 2-9 3.5-11" />
    <circle cx="7" cy="18" r="1.5" />
    <circle cx="13" cy="18" r="1.5" />
  </svg>
);

const SpecialtyIcon = ({
  type,
  className,
}: {
  type: DoctorSpecialtyType;
  className?: string;
}) => {
  if (type === "all") return <LuCalendarDays className={className} />;
  if (type === "psychology") return <LuBrain className={className} />;
  if (type === "neurology") return <LuBrainCircuit className={className} />;
  if (type === "internal") return <LuStethoscope className={className} />;
  if (type === "pediatrics") return <LuBaby className={className} />;
  if (type === "dermatology") return <DermatologyIcon className={className} />;
  if (type === "cardiology") return <LuHeartPulse className={className} />;
  return <LuEllipsis className={className} />;
};

export const DoctorsSpecialtiesFilter = ({
  className,
}: DoctorsSpecialtiesFilterProps) => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const activeSpecialty = searchParams.get("specialty") ?? "";

  const handleSelectSpecialty = (slug: string) => {
    const params = new URLSearchParams(searchParams.toString());
    if (slug && slug !== "more") {
      params.set("specialty", slug);
    } else {
      params.delete("specialty");
    }
    router.push(`/doctors?${params.toString()}`);
  };

  return (
    <div
      className={`w-full bg-white rounded-3xl border border-slate-100 shadow-[0_4px_24px_rgba(0,0,0,0.04)] p-3 sm:p-4 flex flex-col gap-1 ${
        className ?? ""
      }`}
      dir="rtl"
    >
      {DOCTORS_SPECIALTIES.map((specialty) => {
        const isActive =
          activeSpecialty === specialty.slug ||
          (specialty.slug === "" && !activeSpecialty);

        return (
          <button
            key={specialty.id}
            type="button"
            onClick={() => handleSelectSpecialty(specialty.slug)}
            className={`w-full flex items-center justify-between py-3 px-4 rounded-2xl transition-all cursor-pointer text-sm font-medium ${
              isActive
                ? "bg-[#0066cc] text-white font-bold shadow-xs hover:bg-[#005bb8]"
                : "text-slate-700 hover:text-[#0066cc] hover:bg-slate-50 border-b border-slate-100/70 last:border-b-0"
            }`}
          >
            <span>{specialty.name}</span>
            <SpecialtyIcon
              type={specialty.iconType}
              className={`w-5 h-5 shrink-0 ${
                isActive ? "text-white" : "text-blue-500"
              }`}
            />
          </button>
        );
      })}
    </div>
  );
};


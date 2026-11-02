"use client";

import { useState } from "react";
import Image from "next/image";
import { LuBrain } from "react-icons/lu";
import { DoctorDashboardProfileInfo } from "./DoctorDashboardProfileInfo";
import { DoctorDashboardAppointmentToggle } from "./DoctorDashboardAppointmentToggle";
import { DEFAULT_DOCTOR_DASHBOARD_PROFILE_BANNER_DATA } from "../../constants";
import type { DoctorDashboardProfileBannerProps } from "@/types";

export const DoctorDashboardProfileBanner = ({
  doctor = DEFAULT_DOCTOR_DASHBOARD_PROFILE_BANNER_DATA,
  onToggleAcceptingAppointments,
  className,
}: DoctorDashboardProfileBannerProps) => {
  const [isAccepting, setIsAccepting] = useState(doctor.isAcceptingAppointments ?? true);

  const handleToggle = (status: boolean) => {
    setIsAccepting(status);
    onToggleAcceptingAppointments?.(status);
  };

  return (
    <section
      className={`relative overflow-hidden rounded-2xl md:rounded-3xl border border-blue-100/80 bg-gradient-to-l from-[#eaf4fe] via-[#f1f7fe] to-[#f7fbff] p-4 sm:p-6 shadow-[0_2px_15px_rgba(30,144,255,0.04)] ${
        className ?? ""
      }`}
      dir="rtl"
      aria-label="اطلاعات پروفایل پزشک"
    >
      <div className="absolute left-1/3 top-1/2 -translate-y-1/2 pointer-events-none opacity-10 text-blue-500">
        <LuBrain className="w-36 h-36 md:w-48 md:h-48" />
      </div>

      <div className="relative z-10 flex flex-col md:flex-row items-stretch md:items-center justify-between gap-5">
        <div className="flex items-center gap-4 sm:gap-6">
          <div className="relative w-24 h-28 sm:w-28 sm:h-32 md:w-32 md:h-36 shrink-0 rounded-2xl overflow-hidden border border-white/80 shadow-xs">
            <Image
              src={doctor.avatarUrl}
              alt={doctor.name}
              fill
              sizes="(max-width: 768px) 112px, 128px"
              className="object-cover object-top"
              priority
            />
          </div>

          <DoctorDashboardProfileInfo
            name={doctor.name}
            specialty={doctor.specialty}
            isVerified={doctor.isVerified}
            rating={doctor.rating}
            reviewsCount={doctor.reviewsCount}
            profileSlug={doctor.profileSlug}
          />
        </div>

        <div className="self-center md:self-auto">
          <DoctorDashboardAppointmentToggle isAccepting={isAccepting} onToggle={handleToggle} />
        </div>
      </div>
    </section>
  );
};

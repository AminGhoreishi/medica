"use client";

import { useState } from "react";
import { LuMenu } from "react-icons/lu";
import { DoctorDashboardHeaderNav } from "./DoctorDashboardHeaderNav";
import { DoctorDashboardHeaderActions } from "./DoctorDashboardHeaderActions";
import { DoctorDashboardMobileNav } from "./DoctorDashboardMobileNav";
import {
  DEFAULT_DOCTOR_DASHBOARD_USER,
  DEFAULT_DOCTOR_DASHBOARD_HEADER_NAV_ITEMS,
} from "../../constants";
import type { DoctorDashboardHeaderContainerProps } from "@/types";

export const DoctorDashboardHeaderContainer = ({
  user = DEFAULT_DOCTOR_DASHBOARD_USER,
  navItems = DEFAULT_DOCTOR_DASHBOARD_HEADER_NAV_ITEMS,
  className,
}: DoctorDashboardHeaderContainerProps) => {
  const [isMobileNavOpen, setIsMobileNavOpen] = useState(false);

  return (
    <>
      <header
        className={`sticky top-0 z-30 w-full bg-white border-b border-slate-100 shadow-xs h-13 sm:h-14 md:h-16 px-3.5 sm:px-6 lg:px-8 flex items-center justify-between transition-all duration-200 ${
          className ?? ""
        }`}
        dir="rtl"
      >
        <div className="flex items-center gap-2.5 sm:gap-4 h-full">
          <button
            type="button"
            onClick={() => setIsMobileNavOpen(true)}
            className="flex md:hidden items-center justify-center w-9 h-9 rounded-xl text-slate-700 hover:text-blue-600 hover:bg-slate-100 transition-colors focus:outline-hidden"
            aria-label="باز کردن منو"
          >
            <LuMenu className="w-5 h-5" />
          </button>

          <DoctorDashboardHeaderNav items={navItems} className="hidden md:flex" />
        </div>

        <DoctorDashboardHeaderActions user={user} />
      </header>

      <DoctorDashboardMobileNav
        isOpen={isMobileNavOpen}
        onClose={() => setIsMobileNavOpen(false)}
      />
    </>
  );
};

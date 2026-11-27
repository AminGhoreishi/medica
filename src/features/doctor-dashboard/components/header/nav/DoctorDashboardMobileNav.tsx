"use client";

import Link from "next/link";
import { LuX, LuHeartPulse } from "react-icons/lu";
import {
  Drawer,
  DrawerContent,
  DrawerTitle,
  DrawerDescription,
  DrawerClose,
} from "@/components/ui";
import { DoctorDashboardSidebarNav } from "../../sidebar/DoctorDashboardSidebarNav";
import { DoctorDashboardSupportCard } from "../../sidebar/DoctorDashboardSupportCard";
import {
  DEFAULT_DOCTOR_DASHBOARD_NAV_ITEMS,
  DEFAULT_DOCTOR_DASHBOARD_SUPPORT_INFO,
} from "../../../constants";
import type { DoctorDashboardMobileNavProps } from "@/types";

export const DoctorDashboardMobileNav = ({
  isOpen,
  onClose,
  sidebarNavItems = DEFAULT_DOCTOR_DASHBOARD_NAV_ITEMS,
  supportInfo = DEFAULT_DOCTOR_DASHBOARD_SUPPORT_INFO,
  className,
}: DoctorDashboardMobileNavProps) => {
  return (
    <Drawer
      direction="right"
      open={isOpen}
      onOpenChange={(open) => {
        if (!open) {
          onClose();
        }
      }}
    >
      <DrawerContent
        className={`fixed inset-y-0 right-0 z-50 h-full w-72 max-w-[85vw] bg-white border-l border-slate-100 shadow-2xl flex flex-col justify-between p-4 overflow-y-auto outline-hidden md:hidden ${
          className ?? ""
        }`}
        dir="rtl"
      >
        <div className="flex flex-col gap-5">
          <div className="flex items-center justify-between pb-3.5 border-b border-slate-100">
            <Link href="/" onClick={onClose} className="flex items-center gap-2">
              <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-blue-50 text-blue-600">
                <LuHeartPulse className="w-4.5 h-4.5" />
              </div>
              <DrawerTitle className="text-base font-bold text-slate-800">پنل پزشک</DrawerTitle>
            </Link>

            <DrawerClose asChild>
              <button
                type="button"
                onClick={onClose}
                className="flex items-center justify-center w-8 h-8 rounded-lg text-slate-500 hover:text-slate-800 hover:bg-slate-100 transition-colors"
                aria-label="بستن منو"
              >
                <LuX className="w-5 h-5" />
              </button>
            </DrawerClose>
          </div>

          <DrawerDescription className="sr-only">منوی ناوبری موبایل پنل پزشک</DrawerDescription>

          <DoctorDashboardSidebarNav items={sidebarNavItems} onItemClick={onClose} />
        </div>

        <div className="mt-6 pt-4 border-t border-slate-100">
          <DoctorDashboardSupportCard supportInfo={supportInfo} />
        </div>
      </DrawerContent>
    </Drawer>
  );
};

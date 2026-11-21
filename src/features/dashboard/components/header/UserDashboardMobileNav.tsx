"use client";

import { useState } from "react";
import Link from "next/link";
import { LuMenu, LuX, LuHeartPulse, LuGlobe, LuSearch } from "react-icons/lu";
import {
  Drawer,
  DrawerContent,
  DrawerTitle,
  DrawerDescription,
  DrawerClose,
} from "@/components/ui";
import { UserDashboardSidebarNav } from "../sidebar/UserDashboardSidebarNav";
import { DEFAULT_USER_DASHBOARD_NAV_ITEMS } from "../../constants";
import { cn } from "@/lib/utils";
import type { UserDashboardMobileNavProps } from "@/types";

export const UserDashboardMobileNav = ({
  navItems = DEFAULT_USER_DASHBOARD_NAV_ITEMS,
  className,
}: UserDashboardMobileNavProps) => {
  const [isOpen, setIsOpen] = useState(false);

  const handleClose = () => {
    setIsOpen(false);
  };

  return (
    <div className={cn("flex md:hidden", className)}>
      <button
        type="button"
        onClick={() => setIsOpen(true)}
        className="flex items-center justify-center size-9 rounded-xl text-slate-700 hover:text-[#0096a6] hover:bg-slate-100 transition-colors cursor-pointer"
        aria-label="باز کردن منوی پیشخوان"
      >
        <LuMenu className="size-5" />
      </button>

      <Drawer
        direction="right"
        open={isOpen}
        onOpenChange={(open) => {
          if (!open) {
            handleClose();
          }
        }}
      >
        <DrawerContent
          className="fixed inset-y-0 right-0 z-50 h-full w-72 max-w-[85vw] bg-white border-l border-slate-100 shadow-2xl flex flex-col justify-between p-4 overflow-y-auto outline-hidden md:hidden"
          dir="rtl"
        >
          <div className="flex flex-col gap-4">
            <div className="flex items-center justify-between pb-3.5 border-b border-slate-100">
              <div className="flex items-center gap-2.5">
                <div className="size-8 rounded-lg bg-cyan-50 text-[#0096a6] flex items-center justify-center font-bold">
                  <LuHeartPulse className="size-4" />
                </div>
                <DrawerTitle className="text-base font-bold text-slate-800">
                  پیشخوان کاربری
                </DrawerTitle>
              </div>

              <DrawerClose asChild>
                <button
                  type="button"
                  onClick={handleClose}
                  className="flex items-center justify-center size-8 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors"
                  aria-label="بستن منو"
                >
                  <LuX className="size-5" />
                </button>
              </DrawerClose>
            </div>

            <DrawerDescription className="sr-only">
              منوی ناوبری موبایل پیشخوان کاربری
            </DrawerDescription>

            <UserDashboardSidebarNav navItems={navItems} onItemClick={handleClose} className="border-0 p-0 shadow-none" />
          </div>

          <div className="mt-6 pt-4 border-t border-slate-100 flex flex-col gap-2">
            <Link
              href="/doctors"
              onClick={handleClose}
              className="flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-semibold text-[#0096a6] bg-cyan-50/60 hover:bg-cyan-100/60 transition-colors"
            >
              <LuSearch className="size-4 shrink-0" />
              <span>رزرو نوبت جدید</span>
            </Link>

            <Link
              href="/"
              onClick={handleClose}
              className="flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-semibold text-slate-600 hover:text-slate-900 hover:bg-slate-50 transition-colors"
            >
              <LuGlobe className="size-4 shrink-0 text-slate-400" />
              <span>صفحه اصلی سایت</span>
            </Link>
          </div>
        </DrawerContent>
      </Drawer>
    </div>
  );
};

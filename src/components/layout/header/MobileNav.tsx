"use client";

import { useState } from "react";
import Link from "next/link";
import { LuMenu, LuX, LuHeartPulse } from "react-icons/lu";
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "@/components/ui";
import { AuthButton } from "./AuthButton";
import type { MobileNavProps } from "@/types";

export const MobileNav = ({ items, user }: MobileNavProps) => {
  const [isOpen, setIsOpen] = useState(false);

  const closeMenu = () => {
    setIsOpen(false);
  };

  return (
    <Drawer direction="top" open={isOpen} onOpenChange={setIsOpen}>
      <div className="flex items-center gap-3 lg:hidden">
        <AuthButton user={user} className="hidden sm:inline-flex" />

        <DrawerTrigger asChild>
          <button
            type="button"
            aria-label="باز کردن منوی ناوبری"
            className="flex items-center justify-center w-10 h-10 text-slate-700 hover:text-[#0096a6] rounded-xl hover:bg-slate-100 transition-colors"
          >
            <LuMenu className="w-6 h-6" />
          </button>
        </DrawerTrigger>

        <DrawerContent
          className="fixed inset-x-0 top-0 z-50 max-h-[85vh] w-full bg-white rounded-b-3xl border-b border-slate-200 shadow-2xl flex flex-col justify-between p-5 sm:p-6 overflow-y-auto outline-hidden"
          dir="rtl"
        >
          <div className="flex flex-col">
            <DrawerHeader className="p-0 text-right">
              <div className="flex items-center justify-between pb-4 border-b border-slate-100">
                <Link href="/" onClick={closeMenu} className="flex items-center gap-2.5">
                  <div className="flex items-center justify-center w-9 h-9 rounded-xl bg-cyan-50/80 text-[#0096a6]">
                    <LuHeartPulse className="w-5 h-5" />
                  </div>
                  <DrawerTitle className="text-xl font-bold tracking-tight text-[#163a50]">
                    پزشک‌یاب
                  </DrawerTitle>
                </Link>

                <DrawerClose asChild>
                  <button
                    type="button"
                    aria-label="بستن منو"
                    className="flex items-center justify-center w-8 h-8 rounded-lg text-slate-500 hover:text-slate-800 hover:bg-slate-100 transition-colors"
                  >
                    <LuX className="w-5 h-5" />
                  </button>
                </DrawerClose>
              </div>

              <DrawerDescription className="sr-only">
                منوی ناوبری اصلی سایت پزشک‌یاب
              </DrawerDescription>
            </DrawerHeader>

            <nav className="flex flex-col gap-1.5 py-4">
              {items.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={closeMenu}
                  className={`px-3.5 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                    item.isActive
                      ? "bg-cyan-50 text-[#0096a6] font-semibold"
                      : "text-slate-700 hover:bg-slate-50 hover:text-[#0096a6]"
                  }`}
                >
                  {item.label}
                </Link>
              ))}
            </nav>
          </div>

          <div className="pt-4 border-t border-slate-100 sm:hidden">
            <AuthButton user={user} className="w-full justify-center" onClick={closeMenu} />
          </div>

          <div className="mx-auto mt-4 h-1.5 w-12 shrink-0 rounded-full bg-slate-200" />
        </DrawerContent>
      </div>
    </Drawer>
  );
};

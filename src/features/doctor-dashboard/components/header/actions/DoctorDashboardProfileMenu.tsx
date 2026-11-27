"use client";

import { useState, useRef, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { signOut } from "next-auth/react";
import { LuChevronDown, LuUser, LuSettings, LuLogOut } from "react-icons/lu";
import type { DoctorDashboardProfileMenuProps } from "@/types";

export const DoctorDashboardProfileMenu = ({
  user,
  className,
}: DoctorDashboardProfileMenuProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleOutsideClick = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    if (isOpen) {
      document.addEventListener("mousedown", handleOutsideClick);
    }

    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
    };
  }, [isOpen]);

  return (
    <div ref={menuRef} className={`relative ${className ?? ""}`}>
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        className="flex items-center gap-2 sm:gap-3 py-1 px-1.5 sm:py-1.5 sm:px-2 rounded-xl hover:bg-slate-50 transition-colors focus:outline-hidden select-none cursor-pointer"
        aria-expanded={isOpen}
        aria-haspopup="true"
      >
        <div className="relative w-8 h-8 sm:w-10 sm:h-10 rounded-full overflow-hidden border border-slate-200 shrink-0">
          <Image src={user.avatarUrl} alt={user.name} fill sizes="40px" className="object-cover" />
        </div>

        <span dir="rtl" className="text-sm font-semibold text-slate-800 hidden sm:inline-block">
          {user.name}
        </span>

        <LuChevronDown
          className={`w-3.5 h-3.5 sm:w-4 sm:h-4 text-slate-500 transition-transform duration-200 ${
            isOpen ? "rotate-180" : ""
          }`}
        />
      </button>

      {isOpen && (
        <div
          dir="rtl"
          className="absolute left-0 mt-2 w-52 rounded-2xl bg-white border border-slate-100 shadow-xl py-2 z-50 flex flex-col gap-1 animate-in fade-in zoom-in-95 duration-150"
        >
          <div className="px-4 py-2 border-b border-slate-100">
            <p className="text-xs text-slate-400">حساب کاربری پزشک</p>
            <p className="text-sm font-bold text-slate-800 truncate mt-0.5">{user.name}</p>
          </div>

          <Link
            href="/doctor-dashboard/profile"
            onClick={() => setIsOpen(false)}
            className="flex items-center gap-2.5 px-4 py-2 text-xs font-medium text-slate-700 hover:text-blue-600 hover:bg-slate-50 transition-colors"
          >
            <LuUser className="w-4 h-4 text-slate-400" />
            <span>مشاهده پروفایل</span>
          </Link>

          <Link
            href="/doctor-dashboard/settings"
            onClick={() => setIsOpen(false)}
            className="flex items-center gap-2.5 px-4 py-2 text-xs font-medium text-slate-700 hover:text-blue-600 hover:bg-slate-50 transition-colors"
          >
            <LuSettings className="w-4 h-4 text-slate-400" />
            <span>تنظیمات</span>
          </Link>

          <div className="my-1 border-t border-slate-100" />

          <button
            type="button"
            onClick={() => {
              setIsOpen(false);
              signOut({ callbackUrl: "/login" });
            }}
            className="flex items-center gap-2.5 px-4 py-2 text-xs font-medium text-red-600 hover:bg-red-50 transition-colors w-full text-right cursor-pointer"
          >
            <LuLogOut className="w-4 h-4 text-red-500" />
            <span>خروج از حساب</span>
          </button>
        </div>
      )}
    </div>
  );
};

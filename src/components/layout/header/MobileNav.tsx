"use client";

import { useState } from "react";
import Link from "next/link";
import { LuMenu, LuX } from "react-icons/lu";
import { AuthButton } from "./AuthButton";
import type { MobileNavProps } from "@/types";

export const MobileNav = ({ items, user }: MobileNavProps) => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleOpen = () => {
    setIsOpen((prev) => !prev);
  };

  const closeMenu = () => {
    setIsOpen(false);
  };

  return (
    <div className="flex items-center gap-3 lg:hidden">
      <AuthButton user={user} className="hidden sm:inline-flex" />

      <button
        type="button"
        onClick={toggleOpen}
        aria-label="Toggle Navigation Menu"
        aria-expanded={isOpen}
        className="flex items-center justify-center w-10 h-10 text-slate-700 hover:text-[#0096a6] rounded-xl hover:bg-slate-100 transition-colors"
      >
        {isOpen ? <LuX className="w-6 h-6" /> : <LuMenu className="w-6 h-6" />}
      </button>

      {isOpen && (
        <div className="fixed inset-x-0 top-20 bg-white border-b border-slate-200 shadow-xl z-50 p-6 flex flex-col gap-4 animate-in fade-in slide-in-from-top-4 duration-200">
          <nav className="flex flex-col gap-2">
            {items.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={closeMenu}
                className={`px-3 py-2.5 rounded-lg text-base font-medium transition-colors ${
                  item.isActive
                    ? "bg-cyan-50 text-[#0096a6] font-semibold"
                    : "text-slate-700 hover:bg-slate-50 hover:text-[#0096a6]"
                }`}
              >
                {item.label}
              </Link>
            ))}
          </nav>
          <div className="pt-3 border-t border-slate-100 sm:hidden">
            <AuthButton user={user} className="w-full justify-center" onClick={closeMenu} />
          </div>
        </div>
      )}
    </div>
  );
};

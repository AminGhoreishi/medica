"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { DesktopNavItemsProps } from "@/types";

export const DesktopNavItems = ({ items }: DesktopNavItemsProps) => {
  const pathname = usePathname();

  const isLinkActive = (href: string): boolean => {
    if (href === "/") {
      return pathname === "/";
    }
    return (
      pathname === href ||
      pathname.startsWith(`${href}/`) ||
      (href === "/doctors" && pathname.startsWith("/doctor"))
    );
  };

  return (
    <>
      {items.map((item) => {
        const isActive = isLinkActive(item.href);

        return (
          <Link
            key={item.href}
            href={item.href}
            className={`relative flex items-center h-full text-[15px] font-medium transition-colors duration-200 ${
              isActive
                ? "text-[#0096a6] font-semibold after:absolute after:bottom-0 after:right-0 after:left-0 after:h-[3px] after:bg-[#0096a6] after:rounded-full"
                : "text-slate-600 hover:text-[#0096a6]"
            }`}
          >
            {item.label}
          </Link>
        );
      })}
    </>
  );
};


import Link from "next/link";
import type { DesktopNavFallbackProps } from "@/types";

export const DesktopNavFallback = ({ items }: DesktopNavFallbackProps) => {
  return (
    <>
      {items.map((item) => (
        <Link
          key={item.href}
          href={item.href}
          className="relative flex items-center h-full text-[15px] font-medium text-slate-600 hover:text-[#0096a6] transition-colors duration-200"
        >
          {item.label}
        </Link>
      ))}
    </>
  );
};


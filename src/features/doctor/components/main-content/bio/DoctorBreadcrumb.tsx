import Link from "next/link";
import { LuChevronLeft } from "react-icons/lu";
import type { DoctorBreadcrumbProps } from "@/types";

export const DoctorBreadcrumb = ({
  items,
  className,
}: DoctorBreadcrumbProps) => {
  return (
    <nav
      aria-label="مسیر راهنما"
      className={`flex items-center gap-1.5 text-xs text-slate-400 font-dana ${className ?? ""}`}
    >
      {items.map((item, index) => {
        const isLast = index === items.length - 1;

        if (isLast || !item.href) {
          return (
            <span key={item.label} className="text-slate-600 font-medium">
              {item.label}
            </span>
          );
        }

        return (
          <div key={item.label} className="flex items-center gap-1.5">
            <Link
              href={item.href}
              className="hover:text-[#0096a6] transition-colors"
            >
              {item.label}
            </Link>
            <LuChevronLeft className="w-3.5 h-3.5 text-slate-300 shrink-0" />
          </div>
        );
      })}
    </nav>
  );
};


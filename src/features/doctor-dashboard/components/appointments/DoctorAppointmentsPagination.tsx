"use client";

import { useCallback } from "react";
import { useRouter, usePathname, useSearchParams } from "next/navigation";
import { LuChevronLeft, LuChevronRight } from "react-icons/lu";
import type { DoctorAppointmentsPaginationProps } from "@/types";

const toPersianDigits = (num: number): string =>
  num.toString().replace(/\d/g, (d) => "۰۱۲۳۴۵۶۷۸۹"[parseInt(d)]);

export const DoctorAppointmentsPagination = ({
  currentPage,
  totalPages,
  totalResults,
  resultsPerPage,
  className,
}: DoctorAppointmentsPaginationProps) => {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const navigateToPage = useCallback(
    (page: number) => {
      const params = new URLSearchParams(searchParams.toString());
      if (page <= 1) {
        params.delete("page");
      } else {
        params.set("page", String(page));
      }
      const qs = params.toString();
      router.push(`${pathname}${qs ? `?${qs}` : ""}`, { scroll: false });
    },
    [router, pathname, searchParams]
  );

  if (totalPages <= 1) return null;

  const startResult = (currentPage - 1) * resultsPerPage + 1;
  const endResult = Math.min(currentPage * resultsPerPage, totalResults);
  const pages = Array.from({ length: totalPages }, (_, i) => i + 1);

  return (
    <div
      className={`flex flex-col-reverse items-center gap-3 sm:flex-row sm:justify-between ${className ?? ""}`}
      dir="rtl"
    >
      <p className="text-xs text-slate-500">
        نمایش {toPersianDigits(startResult)} تا {toPersianDigits(endResult)} از{" "}
        {toPersianDigits(totalResults)} نتیجه
      </p>

      <div className="flex items-center gap-1">
        <button
          type="button"
          onClick={() => navigateToPage(currentPage + 1)}
          disabled={currentPage >= totalPages}
          className="flex items-center justify-center w-8 h-8 rounded-lg border border-slate-200 text-slate-500 transition-colors hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
        >
          <LuChevronLeft className="w-4 h-4" />
        </button>

        {pages.map((page) => (
          <button
            key={page}
            type="button"
            onClick={() => navigateToPage(page)}
            className={`flex items-center justify-center w-8 h-8 rounded-lg text-xs font-medium transition-colors cursor-pointer ${
              page === currentPage
                ? "bg-blue-600 text-white shadow-sm"
                : "text-slate-600 hover:bg-slate-50"
            }`}
          >
            {toPersianDigits(page)}
          </button>
        ))}

        <button
          type="button"
          onClick={() => navigateToPage(currentPage - 1)}
          disabled={currentPage <= 1}
          className="flex items-center justify-center w-8 h-8 rounded-lg border border-slate-200 text-slate-500 transition-colors hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
        >
          <LuChevronRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};

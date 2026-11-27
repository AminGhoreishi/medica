"use client";

import { usePathname, useSearchParams } from "next/navigation";
import {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui";
import { getPaginationPages, toPersianDigits } from "@/utils";
import type { DoctorsPaginationProps } from "@/types";

export const DoctorsPagination = ({
  currentPage,
  totalPages,
  className,
}: DoctorsPaginationProps) => {
  const pathname = usePathname();
  const searchParams = useSearchParams();

  if (totalPages <= 1) {
    return null;
  }

  const createPageUrl = (pageNumber: number): string => {
    const params = new URLSearchParams(searchParams.toString());
    if (pageNumber <= 1) {
      params.delete("page");
    } else {
      params.set("page", String(pageNumber));
    }
    const queryString = params.toString();
    return queryString ? `${pathname}?${queryString}` : pathname;
  };

  const pages = getPaginationPages(currentPage, totalPages);
  const isFirstPage = currentPage <= 1;
  const isLastPage = currentPage >= totalPages;

  return (
    <div
      className={`pt-6 border-t border-slate-200/80 flex justify-center w-full ${className ?? ""}`}
      dir="rtl"
    >
      <Pagination>
        <PaginationContent>
          <PaginationItem>
            <PaginationPrevious
              href={createPageUrl(currentPage - 1)}
              ariaDisabled={isFirstPage}
              scroll={false}
            />
          </PaginationItem>

          {pages.map((item, index) => {
            if (item === "ellipsis") {
              return (
                <PaginationItem key={`ellipsis-${index}`}>
                  <PaginationEllipsis />
                </PaginationItem>
              );
            }

            const isActive = item === currentPage;

            return (
              <PaginationItem key={item}>
                <PaginationLink
                  href={createPageUrl(item)}
                  isActive={isActive}
                  scroll={false}
                  className="font-dana ss02"
                >
                  {toPersianDigits(item)}
                </PaginationLink>
              </PaginationItem>
            );
          })}

          <PaginationItem>
            <PaginationNext
              href={createPageUrl(currentPage + 1)}
              ariaDisabled={isLastPage}
              scroll={false}
            />
          </PaginationItem>
        </PaginationContent>
      </Pagination>
    </div>
  );
};

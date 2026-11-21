"use client";

import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
  PaginationPrevious,
  PaginationNext,
  PaginationEllipsis,
} from "@/components/ui";
import { getPaginationPages } from "@/utils";
import type { UserDashboardAppointmentsPaginationProps } from "@/types";

export const UserDashboardAppointmentsPagination = ({
  pagination,
  activeFilter,
  className,
}: UserDashboardAppointmentsPaginationProps) => {
  if (pagination.totalPages <= 1) {
    return null;
  }

  const pages = getPaginationPages(pagination.page, pagination.totalPages);

  const getPageUrl = (pageNumber: number): string => {
    const params = new URLSearchParams();
    if (activeFilter !== "all") {
      params.set("status", activeFilter);
    }
    if (pageNumber > 1) {
      params.set("page", pageNumber.toString());
    }
    const query = params.toString();
    return query ? `/dashboard/appointments?${query}` : "/dashboard/appointments";
  };

  return (
    <Pagination className={className} dir="rtl">
      <PaginationContent>
        <PaginationItem>
          <PaginationPrevious
            href={getPageUrl(Math.max(1, pagination.page - 1))}
            ariaDisabled={pagination.page <= 1}
          />
        </PaginationItem>

        {pages.map((p, index) => {
          if (p === "ellipsis") {
            return (
              <PaginationItem key={`ellipsis-${index}`}>
                <PaginationEllipsis />
              </PaginationItem>
            );
          }

          return (
            <PaginationItem key={p}>
              <PaginationLink
                href={getPageUrl(p)}
                isActive={p === pagination.page}
              >
                {p}
              </PaginationLink>
            </PaginationItem>
          );
        })}

        <PaginationItem>
          <PaginationNext
            href={getPageUrl(Math.min(pagination.totalPages, pagination.page + 1))}
            ariaDisabled={pagination.page >= pagination.totalPages}
          />
        </PaginationItem>
      </PaginationContent>
    </Pagination>
  );
};

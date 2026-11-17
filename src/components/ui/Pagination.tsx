"use client";

import * as React from "react";
import Link from "next/link";
import { LuChevronLeft, LuChevronRight, LuEllipsis } from "react-icons/lu";
import { cn } from "@/lib/utils";
import type {
  PaginationProps,
  PaginationContentProps,
  PaginationItemProps,
  PaginationLinkProps,
  PaginationPreviousProps,
  PaginationNextProps,
  PaginationEllipsisProps,
} from "@/types";

export const Pagination = ({ className, ...props }: PaginationProps) => {
  return (
    <nav
      role="navigation"
      aria-label="pagination"
      className={cn("mx-auto flex w-full justify-center", className)}
      {...props}
    />
  );
};
Pagination.displayName = "Pagination";

export const PaginationContent = React.forwardRef<HTMLUListElement, PaginationContentProps>(
  ({ className, ...props }, ref) => {
    return (
      <ul ref={ref} className={cn("flex flex-row items-center gap-1.5", className)} {...props} />
    );
  }
);
PaginationContent.displayName = "PaginationContent";

export const PaginationItem = React.forwardRef<HTMLLIElement, PaginationItemProps>(
  ({ className, ...props }, ref) => {
    return <li ref={ref} className={cn("", className)} {...props} />;
  }
);
PaginationItem.displayName = "PaginationItem";

export const PaginationLink = ({
  className,
  isActive,
  size = "icon",
  ariaDisabled,
  onClick,
  ...props
}: PaginationLinkProps) => {
  return (
    <Link
      aria-current={isActive ? "page" : undefined}
      aria-disabled={ariaDisabled}
      tabIndex={ariaDisabled ? -1 : undefined}
      onClick={(event) => {
        if (ariaDisabled) {
          event.preventDefault();
          return;
        }
        onClick?.(event);
      }}
      className={cn(
        "inline-flex items-center justify-center whitespace-nowrap rounded-xl text-xs sm:text-sm font-semibold transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500",
        isActive
          ? "bg-blue-600 text-white shadow-sm shadow-blue-200"
          : "border border-slate-200 bg-white text-slate-700 hover:bg-slate-50 hover:text-slate-900",
        ariaDisabled && "pointer-events-none opacity-40 cursor-not-allowed",
        size === "default" && "h-9 px-3.5 py-2",
        size === "sm" && "h-8 rounded-lg px-2.5 text-xs",
        size === "lg" && "h-10 rounded-xl px-5",
        size === "icon" && "h-9 w-9",
        className
      )}
      {...props}
    />
  );
};
PaginationLink.displayName = "PaginationLink";

export const PaginationPrevious = ({ className, children, ...props }: PaginationPreviousProps) => {
  return (
    <PaginationLink
      aria-label="صفحه قبلی"
      size="default"
      className={cn("gap-1.5 px-3", className)}
      {...props}
    >
      <LuChevronRight className="h-4 w-4" />
      <span>{children ?? "قبلی"}</span>
    </PaginationLink>
  );
};
PaginationPrevious.displayName = "PaginationPrevious";

export const PaginationNext = ({ className, children, ...props }: PaginationNextProps) => {
  return (
    <PaginationLink
      aria-label="صفحه بعدی"
      size="default"
      className={cn("gap-1.5 px-3", className)}
      {...props}
    >
      <span>{children ?? "بعدی"}</span>
      <LuChevronLeft className="h-4 w-4" />
    </PaginationLink>
  );
};
PaginationNext.displayName = "PaginationNext";

export const PaginationEllipsis = ({ className, ...props }: PaginationEllipsisProps) => {
  return (
    <span
      aria-hidden
      className={cn("flex h-9 w-9 items-center justify-center text-slate-400", className)}
      {...props}
    >
      <LuEllipsis className="h-4 w-4" />
      <span className="sr-only">صفحات بیشتر</span>
    </span>
  );
};
PaginationEllipsis.displayName = "PaginationEllipsis";

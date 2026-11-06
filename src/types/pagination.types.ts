import type { ComponentProps } from "react";
import type Link from "next/link";

export type PaginationProps = ComponentProps<"nav">;

export type PaginationContentProps = ComponentProps<"ul">;

export type PaginationItemProps = ComponentProps<"li">;

export interface PaginationLinkProps extends ComponentProps<typeof Link> {
  isActive?: boolean;
  size?: "default" | "sm" | "lg" | "icon";
  ariaDisabled?: boolean;
}

export type PaginationPreviousProps = PaginationLinkProps;

export type PaginationNextProps = PaginationLinkProps;

export type PaginationEllipsisProps = ComponentProps<"span">;


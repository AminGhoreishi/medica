import type { ReactNode, ComponentProps } from "react";

export type Nullable<T> = T | null;

export type AsyncStatus = "idle" | "loading" | "success" | "error";

export interface BaseEntity {
  id: string;
  createdAt: string;
  updatedAt: string;
}

export interface WithChildrenProps {
  children: ReactNode;
}

export interface BaseComponentProps {
  className?: string;
}

export interface NavigationItem {
  label: string;
  href: string;
  isActive?: boolean;
}

export interface AuthButtonProps {
  className?: string;
  onClick?: () => void;
}

export interface MobileNavProps {
  items: readonly NavigationItem[];
}

export interface FooterLinkItem {
  label: string;
  href: string;
}

export interface SocialLinkItem {
  label: string;
  href: string;
  platform: "instagram" | "telegram" | "linkedin" | "aparat";
}

export type InputProps = ComponentProps<"input">;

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

export interface SessionUser {
  id?: string;
  name?: string | null;
  email?: string | null;
  image?: string | null;
  role?: string;
}

export interface AuthButtonProps {
  className?: string;
  onClick?: () => void;
  user?: SessionUser | null;
}

export interface AuthUserMenuProps {
  user: SessionUser;
  className?: string;
  onClick?: () => void;
}

export interface DesktopNavProps {
  items: readonly NavigationItem[];
  className?: string;
}

export interface DesktopNavItemsProps {
  items: readonly NavigationItem[];
}

export interface DesktopNavFallbackProps {
  items: readonly NavigationItem[];
}

export interface MobileNavProps {
  items: readonly NavigationItem[];
  user?: SessionUser | null;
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

export interface CurrentJalaaliDate {
  year: number;
  month: number;
  day: number;
  dateStr: string;
}

export type InputProps = ComponentProps<"input">;

export type ButtonVariant = "default" | "destructive" | "outline" | "secondary" | "ghost" | "link";
export type ButtonSize = "default" | "sm" | "lg" | "icon";

export interface ButtonProps extends ComponentProps<"button"> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  isLoading?: boolean;
}

export interface PopoverContentProps extends ComponentProps<"div"> {
  align?: "start" | "center" | "end";
  sideOffset?: number;
}

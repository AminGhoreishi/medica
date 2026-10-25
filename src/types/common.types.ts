import type { ReactNode } from "react";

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

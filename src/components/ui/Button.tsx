import type { WithChildrenProps } from "@/types";

export const Button = ({ children }: WithChildrenProps) => {
  return <button type="button">{children}</button>;
};

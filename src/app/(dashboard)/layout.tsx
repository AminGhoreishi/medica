import type { WithChildrenProps } from "@/types";

export default function DashboardLayout({ children }: WithChildrenProps) {
  return <div className="min-h-screen">{children}</div>;
}

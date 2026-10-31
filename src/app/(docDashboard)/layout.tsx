import { Footer, Header } from "@/components";
import type { WithChildrenProps } from "@/types";

export default function DoctorDashboardLayout({ children }: WithChildrenProps) {
  return (
    <>
      <div className="min-h-screen bg-slate-50">{children}</div>
    </>
  );
}

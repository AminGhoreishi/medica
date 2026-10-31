import { DoctorDashboardSidebar } from "@/features/doctor-dashboard";
import type { WithChildrenProps } from "@/types";

export default function DoctorDashboardLayout({ children }: WithChildrenProps) {
  return (
    <div className="flex min-h-screen bg-slate-50" dir="rtl">
      <DoctorDashboardSidebar />
      <div className="flex-1 flex flex-col min-w-0">
        <main className="flex-1 p-6 md:p-8">{children}</main>
      </div>
    </div>
  );
}

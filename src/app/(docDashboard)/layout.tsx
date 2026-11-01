import {
  DoctorDashboardHeaderContainer,
  DoctorDashboardSidebar,
} from "@/features/doctor-dashboard";
import type { WithChildrenProps } from "@/types";

export default function DoctorDashboardLayout({ children }: WithChildrenProps) {
  return (
    <div className="flex min-h-screen bg-slate-50" dir="rtl">
      <DoctorDashboardSidebar className="hidden md:flex" />
      <div className="flex flex-1 flex-col min-w-0">
        <DoctorDashboardHeaderContainer />
        <main className="flex-1 p-6 md:p-8">{children}</main>
      </div>
    </div>
  );
}

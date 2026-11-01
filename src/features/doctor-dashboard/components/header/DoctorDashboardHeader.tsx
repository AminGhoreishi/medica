import { DoctorDashboardHeaderContainer } from "./DoctorDashboardHeaderContainer";
import type { DoctorDashboardHeaderProps } from "@/types";

export const DoctorDashboardHeader = ({
  user,
  navItems,
  className,
}: DoctorDashboardHeaderProps) => {
  return <DoctorDashboardHeaderContainer user={user} navItems={navItems} className={className} />;
};

import type { DoctorDashboardContainerProps } from "@/types";

export const DoctorDashboardContainer = ({
  children,
  className,
}: DoctorDashboardContainerProps) => {
  return <main className={`flex-1 p-6 md:p-8 ${className ?? ""}`}>{children}</main>;
};

import { getDoctorSchedule } from "../../services";
import { DoctorDashboardScheduleForm } from "./DoctorDashboardScheduleForm";
import type { DoctorDashboardScheduleContainerProps } from "@/types";

export const DoctorDashboardScheduleContainer = async ({
  initialData,
  className,
}: DoctorDashboardScheduleContainerProps) => {
  const schedule = initialData ?? (await getDoctorSchedule());

  return (
    <div className={className}>
      <DoctorDashboardScheduleForm initialSchedule={schedule} />
    </div>
  );
};

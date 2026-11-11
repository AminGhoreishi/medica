import { connection } from "next/server";
import { getDoctorAppointmentStats } from "../../../services";
import { DoctorAppointmentsStatsBar } from "./DoctorAppointmentsStatsBar";
import type { DoctorAppointmentsStatsContainerProps } from "@/types";

export const DoctorAppointmentsStatsContainer = async ({
  className,
}: DoctorAppointmentsStatsContainerProps) => {
  await connection();
  const stats = await getDoctorAppointmentStats();

  return <DoctorAppointmentsStatsBar stats={stats} className={className} />;
};

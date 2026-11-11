import { connection } from "next/server";
import { getCurrentJalaaliDate, formatJalaaliFullText } from "@/utils";
import { DoctorAppointmentsDateNav } from "./DoctorAppointmentsDateNav";
import type { DoctorAppointmentsDateNavContainerProps } from "@/types";

export const DoctorAppointmentsDateNavContainer = async ({
  searchParams,
  className,
}: DoctorAppointmentsDateNavContainerProps) => {
  await connection();
  const resolvedParams = searchParams ? await searchParams : {};
  const today = getCurrentJalaaliDate();
  const currentDateStr = resolvedParams.date || today.dateStr;
  const currentDateText = formatJalaaliFullText(currentDateStr);

  return (
    <DoctorAppointmentsDateNav
      currentDateStr={currentDateStr}
      currentDateText={currentDateText}
      className={className}
    />
  );
};

import { connection } from "next/server";
import { DoctorAppointmentsList } from "./DoctorAppointmentsList";
import { DoctorAppointmentsPagination } from "./DoctorAppointmentsPagination";
import { DOCTOR_APPOINTMENTS_PER_PAGE } from "../../../constants";
import { getDoctorAppointments } from "../../../services";
import type { DoctorAppointmentsSectionProps } from "@/types";

export const DoctorAppointmentsSection = async ({
  searchParams,
  initialData,
  className,
}: DoctorAppointmentsSectionProps) => {
  await connection();
  const resolvedParams = searchParams ? await searchParams : {};
  const data = initialData ?? (await getDoctorAppointments(resolvedParams));

  return (
    <section className={`flex flex-col gap-5 ${className ?? ""}`} aria-label="لیست نوبت‌ها">
      <DoctorAppointmentsList appointments={data.appointments} />
      <DoctorAppointmentsPagination
        currentPage={data.currentPage}
        totalPages={data.totalPages}
        totalResults={data.totalResults}
        resultsPerPage={DOCTOR_APPOINTMENTS_PER_PAGE}
      />
    </section>
  );
};

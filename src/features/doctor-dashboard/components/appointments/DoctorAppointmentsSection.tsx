import { DoctorAppointmentsFilterBar } from "./DoctorAppointmentsFilterBar";
import { DoctorAppointmentsList } from "./DoctorAppointmentsList";
import { DoctorAppointmentsPagination } from "./DoctorAppointmentsPagination";
import {
  DEFAULT_DOCTOR_APPOINTMENTS,
  DOCTOR_APPOINTMENTS_PER_PAGE,
  DOCTOR_APPOINTMENT_STATUS_LABELS,
} from "../../constants";
import type {
  DoctorAppointmentsSectionProps,
  DoctorAppointmentStatusTab,
  DoctorAppointmentStatus,
} from "@/types";

const STATUS_KEYS: readonly (DoctorAppointmentStatus | "all")[] = [
  "all",
  "pending",
  "confirmed",
  "cancelled",
  "cancel-request",
  "no-show",
];

export const DoctorAppointmentsSection = async ({
  searchParams,
  activeStatus: propActiveStatus,
  currentPage: propCurrentPage,
  searchQuery: propSearchQuery,
  className,
}: DoctorAppointmentsSectionProps) => {
  const resolvedParams = searchParams ? await searchParams : {};
  const activeStatus = propActiveStatus ?? resolvedParams.status ?? "all";
  const currentPage = propCurrentPage ?? resolvedParams.page ?? "1";
  const searchQuery = propSearchQuery ?? resolvedParams.search ?? "";

  const allAppointments = DEFAULT_DOCTOR_APPOINTMENTS;
  const pageNumber = Math.max(1, parseInt(currentPage, 10) || 1);

  const tabs: readonly DoctorAppointmentStatusTab[] = STATUS_KEYS.map((key) => ({
    id: key,
    label: DOCTOR_APPOINTMENT_STATUS_LABELS[key],
    count:
      key === "all"
        ? allAppointments.length
        : allAppointments.filter((a) => a.status === key).length,
  }));

  const statusFiltered =
    activeStatus === "all"
      ? [...allAppointments]
      : allAppointments.filter((a) => a.status === activeStatus);

  const searchFiltered = searchQuery
    ? statusFiltered.filter(
        (a) =>
          a.patientName.includes(searchQuery) ||
          a.trackingCode.toLowerCase().includes(searchQuery.toLowerCase())
      )
    : statusFiltered;

  const totalResults = searchFiltered.length;
  const totalPages = Math.max(1, Math.ceil(totalResults / DOCTOR_APPOINTMENTS_PER_PAGE));
  const safePage = Math.min(pageNumber, totalPages);
  const startIndex = (safePage - 1) * DOCTOR_APPOINTMENTS_PER_PAGE;
  const paginatedAppointments = searchFiltered.slice(
    startIndex,
    startIndex + DOCTOR_APPOINTMENTS_PER_PAGE
  );

  return (
    <section className={`flex flex-col gap-5 ${className ?? ""}`} aria-label="لیست نوبت‌ها">
      <DoctorAppointmentsFilterBar
        tabs={tabs}
        activeStatus={activeStatus}
        searchQuery={searchQuery}
      />
      <DoctorAppointmentsList appointments={paginatedAppointments} />
      <DoctorAppointmentsPagination
        currentPage={safePage}
        totalPages={totalPages}
        totalResults={totalResults}
        resultsPerPage={DOCTOR_APPOINTMENTS_PER_PAGE}
      />
    </section>
  );
};

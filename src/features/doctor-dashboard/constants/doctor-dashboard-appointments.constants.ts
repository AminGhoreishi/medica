import type { DoctorAppointmentStatus } from "@/types";

export const DOCTOR_APPOINTMENTS_PER_PAGE = 5;

export const DOCTOR_APPOINTMENT_STATUS_LABELS: Record<DoctorAppointmentStatus | "all", string> = {
  all: "همه",
  pending: "در انتظار تایید",
  confirmed: "تایید شده",
  completed: "ویزیت شده",
  cancelled: "لغو شده",
  "cancel-request": "درخواست لغو",
  "no-show": "عدم مراجعه",
};

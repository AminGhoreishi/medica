import { DoctorAppointmentCard } from "./DoctorAppointmentCard";
import type { DoctorAppointmentsListProps } from "@/types";

export const DoctorAppointmentsList = ({
  appointments,
  className,
}: DoctorAppointmentsListProps) => {
  if (appointments.length === 0) {
    return (
      <div className="flex items-center justify-center rounded-2xl border border-dashed border-slate-200 bg-slate-50/50 py-16 text-sm text-slate-500">
        نوبتی یافت نشد
      </div>
    );
  }

  return (
    <div className={`flex flex-col gap-4 ${className ?? ""}`}>
      {appointments.map((appointment) => (
        <DoctorAppointmentCard key={appointment.id} appointment={appointment} />
      ))}
    </div>
  );
};

"use client";

import { useState } from "react";
import { DoctorAppointmentCard } from "../card";
import { DoctorAppointmentDetailModal } from "../modal";
import { updateAppointmentStatusAction } from "../../../actions/appointment.actions";
import type {
  DoctorAppointmentsListProps,
  DoctorAppointmentItem,
  DoctorAppointmentStatus,
} from "@/types";

export const DoctorAppointmentsList = ({
  appointments: initialAppointments,
  className,
}: DoctorAppointmentsListProps) => {
  const [statusOverrides, setStatusOverrides] = useState<Record<string, DoctorAppointmentStatus>>({});
  const [selectedAppointment, setSelectedAppointment] = useState<DoctorAppointmentItem | null>(null);

  const handleStatusChange = async (id: string, newStatus: DoctorAppointmentStatus) => {
    setStatusOverrides((prev) => ({ ...prev, [id]: newStatus }));
    if (selectedAppointment?.id === id) {
      setSelectedAppointment((prev) => (prev ? { ...prev, status: newStatus } : null));
    }
    await updateAppointmentStatusAction({ appointmentId: id, status: newStatus });
  };

  const appointments = initialAppointments.map((item) => ({
    ...item,
    status: statusOverrides[item.id] ?? item.status,
  }));

  if (appointments.length === 0) {
    return (
      <div className="flex items-center justify-center rounded-2xl border border-dashed border-slate-200 bg-slate-50/50 py-16 text-sm text-slate-500">
        نوبتی یافت نشد
      </div>
    );
  }

  return (
    <>
      <div className={`flex flex-col gap-4 ${className ?? ""}`}>
        {appointments.map((appointment) => (
          <DoctorAppointmentCard
            key={appointment.id}
            appointment={appointment}
            onStatusChange={handleStatusChange}
            onOpenDetail={setSelectedAppointment}
          />
        ))}
      </div>

      <DoctorAppointmentDetailModal
        appointment={selectedAppointment}
        isOpen={Boolean(selectedAppointment)}
        onClose={() => setSelectedAppointment(null)}
        onStatusChange={handleStatusChange}
      />
    </>
  );
};

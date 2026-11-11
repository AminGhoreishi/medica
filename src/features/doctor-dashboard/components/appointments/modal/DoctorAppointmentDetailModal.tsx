"use client";

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui";
import { DoctorAppointmentStatusBadge } from "../card";
import { DoctorAppointmentDetailInfo } from "./DoctorAppointmentDetailInfo";
import type {
  DoctorAppointmentDetailModalProps,
  DoctorAppointmentStatus,
} from "@/types";

export const DoctorAppointmentDetailModal = ({
  appointment,
  isOpen,
  onClose,
  onStatusChange,
}: DoctorAppointmentDetailModalProps) => {
  if (!appointment) {
    return null;
  }

  const handleStatus = (newStatus: DoctorAppointmentStatus) => {
    onStatusChange?.(appointment.id, newStatus);
    onClose();
  };

  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <DialogContent dir="rtl" className="max-w-md sm:max-w-lg">
        <DialogHeader>
          <div className="flex items-center justify-between gap-3">
            <DialogTitle>جزئیات نوبت بیمار</DialogTitle>
            <DoctorAppointmentStatusBadge status={appointment.status} />
          </div>
          <DialogDescription>
            اطلاعات نوبت، مشخصات فردی و شرح حال مراجعه‌کننده
          </DialogDescription>
        </DialogHeader>

        <DoctorAppointmentDetailInfo appointment={appointment} />

        <div className="flex flex-wrap items-center justify-end gap-2 pt-2 border-t border-slate-100">
          {appointment.status !== "completed" && (
            <button
              type="button"
              onClick={() => handleStatus("completed")}
              className="px-3.5 py-2 rounded-xl bg-emerald-600 text-white font-medium hover:bg-emerald-700 transition-colors cursor-pointer text-xs"
            >
              ویزیت شد
            </button>
          )}
          {appointment.status !== "no-show" && (
            <button
              type="button"
              onClick={() => handleStatus("no-show")}
              className="px-3.5 py-2 rounded-xl border border-rose-200 bg-rose-50 text-rose-700 font-medium hover:bg-rose-100 transition-colors cursor-pointer text-xs"
            >
              عدم حضور
            </button>
          )}
          {appointment.status !== "cancelled" && (
            <button
              type="button"
              onClick={() => handleStatus("cancelled")}
              className="px-3.5 py-2 rounded-xl border border-slate-200 text-slate-600 font-medium hover:bg-slate-50 transition-colors cursor-pointer text-xs"
            >
              لغو نوبت
            </button>
          )}
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 rounded-xl bg-slate-100 text-slate-700 font-medium hover:bg-slate-200 transition-colors cursor-pointer text-xs me-auto"
          >
            بستن
          </button>
        </div>
      </DialogContent>
    </Dialog>
  );
};

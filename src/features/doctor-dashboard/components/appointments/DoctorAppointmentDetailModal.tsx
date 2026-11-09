"use client";

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui";
import { DoctorAppointmentStatusBadge } from "./DoctorAppointmentStatusBadge";
import { LuPhone, LuIdCard, LuCalendar, LuClock, LuHash } from "react-icons/lu";
import type { DoctorAppointmentDetailModalProps } from "@/types";

export const DoctorAppointmentDetailModal = ({
  appointment,
  isOpen,
  onClose,
  onStatusChange,
}: DoctorAppointmentDetailModalProps) => {
  if (!appointment) {
    return null;
  }

  const handleStatus = (newStatus: "completed" | "no-show" | "cancelled" | "confirmed") => {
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

        <div className="flex flex-col gap-4 py-2 text-xs sm:text-sm">
          <div className="rounded-2xl bg-slate-50 p-4 border border-slate-100 flex flex-col gap-3">
            <div className="flex items-center justify-between border-b border-slate-200/60 pb-2.5">
              <span className="font-bold text-slate-800 text-sm sm:text-base">
                {appointment.patientName}
              </span>
              <span className="text-slate-500">{appointment.serviceType}</span>
            </div>

            <div className="grid grid-cols-2 gap-3 text-slate-600">
              <div className="flex items-center gap-2">
                <LuPhone className="w-4 h-4 text-blue-500 shrink-0" />
                <span className="font-mono">{appointment.phone}</span>
              </div>
              <div className="flex items-center gap-2">
                <LuIdCard className="w-4 h-4 text-blue-500 shrink-0" />
                <span>کد ملی: {appointment.nationalCode || "ثبت نشده"}</span>
              </div>
              <div className="flex items-center gap-2">
                <LuCalendar className="w-4 h-4 text-blue-500 shrink-0" />
                <span>{appointment.date}</span>
              </div>
              <div className="flex items-center gap-2">
                <LuClock className="w-4 h-4 text-blue-500 shrink-0" />
                <span className="font-bold text-slate-800">{appointment.time}</span>
              </div>
            </div>

            <div className="flex items-center gap-2 pt-1 border-t border-slate-200/60 text-slate-500">
              <LuHash className="w-4 h-4 text-slate-400 shrink-0" />
              <span>کد پیگیری: <strong className="font-mono text-slate-700">{appointment.trackingCode}</strong></span>
            </div>
          </div>

          <div className="flex flex-col gap-1.5">
            <span className="font-semibold text-slate-700">علت مراجعه یا توضیحات بیمار:</span>
            <div className="rounded-xl border border-slate-200 bg-white p-3 text-slate-600 leading-relaxed min-h-[60px]">
              {appointment.notes || "توضیحاتی توسط بیمار ثبت نشده است."}
            </div>
          </div>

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
        </div>
      </DialogContent>
    </Dialog>
  );
};


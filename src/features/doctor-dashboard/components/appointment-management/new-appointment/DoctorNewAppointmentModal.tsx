"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui";
import { createManualAppointmentAction } from "../../../actions/appointment.actions";
import { doctorNewAppointmentSchema } from "../../../schemas";
import { DoctorNewAppointmentFormFields } from "./DoctorNewAppointmentFormFields";
import { getCurrentJalaaliDate } from "@/utils";
import type {
  DoctorNewAppointmentModalProps,
  DoctorNewAppointmentFormData,
} from "@/types";

export const DoctorNewAppointmentModal = ({
  isOpen,
  onClose,
  onSuccess,
}: DoctorNewAppointmentModalProps) => {
  const [serverError, setServerError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<DoctorNewAppointmentFormData>({
    resolver: zodResolver(doctorNewAppointmentSchema),
    defaultValues: {
      patientName: "",
      patientPhone: "",
      nationalCode: "",
      timeSlot: "۱۰:۰۰",
      serviceType: "ویزیت حضوری مطب",
      notes: "",
    },
  });

  const handleClose = () => {
    reset();
    setServerError(null);
    onClose();
  };

  const handleFormSubmit = async (data: DoctorNewAppointmentFormData) => {
    setServerError(null);
    const result = await createManualAppointmentAction({
      patientName: data.patientName.trim(),
      patientPhone: data.patientPhone.trim(),
      nationalCode: data.nationalCode?.trim() || undefined,
      jalaliDate: getCurrentJalaaliDate().dateStr,
      timeSlot: data.timeSlot.trim(),
      serviceType: data.serviceType.trim(),
      notes: data.notes?.trim() || undefined,
    });

    if (!result.success) {
      setServerError(result.message || "خطایی در ثبت نوبت رخ داد");
      return;
    }

    reset();
    onSuccess?.();
    onClose();
  };

  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && handleClose()}>
      <DialogContent dir="rtl" className="max-w-md sm:max-w-lg">
        <DialogHeader>
          <DialogTitle>ثبت نوبت دستی / حضوری</DialogTitle>
          <DialogDescription>
            ثبت نوبت جدید توسط پزشک یا منشی برای مراجعین تلفنی یا حضوری
          </DialogDescription>
        </DialogHeader>

        {serverError && (
          <div className="rounded-xl border border-red-200 bg-red-50 p-2.5 text-xs text-red-600 text-center font-medium">
            {serverError}
          </div>
        )}

        <form
          onSubmit={handleSubmit(handleFormSubmit)}
          className="flex flex-col gap-3.5 py-1 text-xs sm:text-sm"
          noValidate
        >
          <DoctorNewAppointmentFormFields register={register} errors={errors} />

          <div className="flex items-center justify-end gap-2.5 pt-3 border-t border-slate-100">
            <button
              type="button"
              onClick={handleClose}
              disabled={isSubmitting}
              className="px-4 py-2 rounded-xl border border-slate-200 text-slate-600 hover:bg-slate-50 transition-colors cursor-pointer"
            >
              انصراف
            </button>
            <button
              type="submit"
              disabled={isSubmitting}
              className="px-5 py-2 rounded-xl bg-blue-600 text-white font-semibold hover:bg-blue-700 disabled:opacity-50 transition-colors cursor-pointer shadow-xs"
            >
              {isSubmitting ? "در حال ثبت..." : "ثبت و رزرو نوبت"}
            </button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
};

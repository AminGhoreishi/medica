"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { bookingFormSchema } from "../schemas/booking.schema";
import { createAppointmentAction } from "../actions/appointment.actions";
import type { BookingFormData } from "@/types";

export const useDoctorBookingForm = (
  doctorSlug?: string,
  selectedDate?: string,
  selectedTime?: string,
  onSuccess?: (trackingCode: string) => void
) => {
  const [serverError, setServerError] = useState<string | null>(null);

  const form = useForm<BookingFormData>({
    resolver: zodResolver(bookingFormSchema),
  });

  const onSubmit = async (data: BookingFormData) => {
    if (!doctorSlug || !selectedDate || !selectedTime) {
      setServerError("اطلاعات پزشک یا زمان نوبت مشخص نیست");
      return;
    }

    setServerError(null);

    const result = await createAppointmentAction({
      doctorSlug,
      jalaliDate: selectedDate,
      timeSlot: selectedTime,
      ...data,
    });

    if (!result.success || !result.data) {
      setServerError(result.message || "خطایی در ثبت نوبت رخ داد");
      return;
    }

    onSuccess?.(result.data.trackingCode);
  };

  return {
    ...form,
    serverError,
    onSubmit: form.handleSubmit(onSubmit),
  };
};


"use client";

import { useState } from "react";
import { LuCheck, LuCheckCheck, LuX } from "react-icons/lu";
import { updateAdminAppointmentStatusAction } from "../../../actions";
import { cn } from "@/lib/utils";
import type {
  AdminAppointmentActionsProps,
  UpdateAdminAppointmentStatusInput,
} from "@/types";

export const AdminAppointmentActions = ({
  appointmentId,
  status,
  onSuccess,
  className,
}: AdminAppointmentActionsProps) => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const handleStatusChange = async (
    nextStatus: UpdateAdminAppointmentStatusInput["status"]
  ) => {
    setIsSubmitting(true);
    setErrorMessage(null);

    const res = await updateAdminAppointmentStatusAction({
      appointmentId,
      status: nextStatus,
    });

    setIsSubmitting(false);

    if (!res.success) {
      setErrorMessage(res.message ?? "خطایی در بروزرسانی وضعیت نوبت رخ داد.");
      return;
    }

    onSuccess?.();
  };

  if (status === "completed" || status === "cancelled" || status === "no-show") {
    return null;
  }

  return (
    <div className={cn("flex flex-col items-end gap-1.5", className)}>
      <div className="flex flex-wrap items-center gap-2">
        {status === "pending" ? (
          <button
            type="button"
            disabled={isSubmitting}
            onClick={() => handleStatusChange("confirmed")}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-emerald-50 hover:bg-emerald-100 text-emerald-700 border border-emerald-200 text-xs font-semibold transition-colors disabled:opacity-50 cursor-pointer"
          >
            <LuCheck className="size-3.5" />
            <span>تایید نوبت</span>
          </button>
        ) : null}

        {status === "confirmed" ? (
          <button
            type="button"
            disabled={isSubmitting}
            onClick={() => handleStatusChange("completed")}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-blue-50 hover:bg-blue-100 text-blue-700 border border-blue-200 text-xs font-semibold transition-colors disabled:opacity-50 cursor-pointer"
          >
            <LuCheckCheck className="size-3.5" />
            <span>ثبت انجام‌شده</span>
          </button>
        ) : null}

        <button
          type="button"
          disabled={isSubmitting}
          onClick={() => handleStatusChange("cancelled")}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-rose-50 hover:bg-rose-100 text-rose-700 border border-rose-200 text-xs font-semibold transition-colors disabled:opacity-50 cursor-pointer"
        >
          <LuX className="size-3.5" />
          <span>لغو نوبت</span>
        </button>
      </div>

      {errorMessage ? (
        <p className="text-[11px] text-rose-600">{errorMessage}</p>
      ) : null}
    </div>
  );
};

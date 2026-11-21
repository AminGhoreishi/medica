"use client";

import { useState, useTransition } from "react";
import { LuTriangleAlert, LuBan } from "react-icons/lu";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
  Button,
} from "@/components/ui";
import { UserDashboardCancelAppointmentSummary } from "./UserDashboardCancelAppointmentSummary";
import { UserDashboardCancelAppointmentReasonField } from "./UserDashboardCancelAppointmentReasonField";
import { cancelAppointmentAction } from "../../../actions";
import type { UserDashboardCancelAppointmentModalProps } from "@/types";

const CANCELLATION_REASONS = [
  "تغییر در برنامه کاری یا شخصی",
  "بهبود وضعیت سلامت و عدم نیاز به ویزیت",
  "رزرو اشتباه روز یا ساعت نوبت",
  "مراجعه به پزشک دیگر",
  "علت دیگر",
] as const;

export const UserDashboardCancelAppointmentModal = ({
  appointment,
  isOpen,
  onClose,
  onSuccess,
}: UserDashboardCancelAppointmentModalProps) => {
  const [selectedReason, setSelectedReason] = useState<string>(CANCELLATION_REASONS[0]);
  const [customReason, setCustomReason] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

  if (!appointment) {
    return null;
  }

  const handleConfirmCancel = () => {
    setError(null);
    const finalReason = selectedReason === "علت دیگر" ? customReason : selectedReason;

    startTransition(async () => {
      const res = await cancelAppointmentAction({
        appointmentId: appointment.id,
        reason: finalReason,
      });

      if (!res.success) {
        setError(res.message || "خطایی در لغو نوبت رخ داد.");
        return;
      }

      onSuccess();
      onClose();
    });
  };

  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="max-w-md" dir="rtl">
        <DialogHeader>
          <div className="flex items-center gap-2 text-rose-600 mb-1">
            <LuBan className="size-5" />
            <DialogTitle className="text-base text-slate-900">لغو نوبت ویزیت</DialogTitle>
          </div>
          <DialogDescription className="text-xs text-slate-500">
            آیا از لغو نوبت زیر اطمینان دارید؟ این عمل غیرقابل بازگشت است.
          </DialogDescription>
        </DialogHeader>

        {error && (
          <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-xs text-rose-700 font-medium">
            {error}
          </div>
        )}

        <UserDashboardCancelAppointmentSummary
          doctorName={appointment.doctorName}
          jalaliDate={appointment.jalaliDate}
          timeSlot={appointment.timeSlot}
          trackingCode={appointment.trackingCode}
        />

        <UserDashboardCancelAppointmentReasonField
          reasons={CANCELLATION_REASONS}
          selectedReason={selectedReason}
          customReason={customReason}
          onSelectedReasonChange={setSelectedReason}
          onCustomReasonChange={setCustomReason}
        />

        <div className="flex items-center gap-2 p-2.5 rounded-xl bg-amber-50 border border-amber-200/70 text-[11px] text-amber-800">
          <LuTriangleAlert className="size-4 text-amber-600 shrink-0" />
          <span>با لغو نوبت، ساعت انتخابی برای سایر بیماران آزاد خواهد شد.</span>
        </div>

        <DialogFooter className="flex items-center justify-end gap-2 pt-2">
          <Button type="button" variant="outline" size="sm" onClick={onClose} disabled={isPending}>
            انصراف
          </Button>
          <Button
            type="button"
            size="sm"
            isLoading={isPending}
            onClick={handleConfirmCancel}
            className="bg-rose-600 hover:bg-rose-700 text-white"
          >
            تأیید و لغو نوبت
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};
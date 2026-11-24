"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui";
import { DoctorBookingModalSummary } from "./DoctorBookingModalSummary";
import { DoctorBookingModalSuccess } from "./DoctorBookingModalSuccess";
import { DoctorBookingModalForm } from "./DoctorBookingModalForm";
import type { DoctorBookingModalProps } from "@/types";

export const DoctorBookingModal = ({
  isOpen,
  onClose,
  doctorName,
  doctorSlug,
  selectedDate,
  selectedTime,
}: DoctorBookingModalProps) => {
  const router = useRouter();
  const [createdTrackingCode, setCreatedTrackingCode] = useState<string | null>(null);

  const handleOpenChange = (open: boolean) => {
    if (!open) {
      setCreatedTrackingCode(null);
      onClose();
    }
  };

  const handleSuccess = (code: string) => {
    setCreatedTrackingCode(code);
    router.refresh();
  };

  return (
    <Dialog open={isOpen} onOpenChange={handleOpenChange}>
      <DialogContent dir="rtl">
        {createdTrackingCode ? (
          <DoctorBookingModalSuccess
            trackingCode={createdTrackingCode}
            doctorName={doctorName}
            selectedDate={selectedDate}
            selectedTime={selectedTime}
            onClose={() => handleOpenChange(false)}
          />
        ) : (
          <>
            <DialogHeader>
              <DialogTitle>تکمیل و ثبت نوبت</DialogTitle>
              <DialogDescription>
                اطلاعات بیمار را جهت صدور برگه نوبت وارد نمایید
              </DialogDescription>
            </DialogHeader>

            <DoctorBookingModalSummary
              doctorName={doctorName}
              selectedDate={selectedDate}
              selectedTime={selectedTime}
            />

            <DoctorBookingModalForm
              doctorSlug={doctorSlug}
              selectedDate={selectedDate}
              selectedTime={selectedTime}
              onSuccess={handleSuccess}
              onCancel={() => handleOpenChange(false)}
            />
          </>
        )}
      </DialogContent>
    </Dialog>
  );
};

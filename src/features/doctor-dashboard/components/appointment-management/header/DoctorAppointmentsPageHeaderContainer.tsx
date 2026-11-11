"use client";

import { useState } from "react";
import { DoctorAppointmentsPageHeader } from "./DoctorAppointmentsPageHeader";
import { DoctorNewAppointmentModal } from "../new-appointment";
import type { DoctorAppointmentsPageHeaderContainerProps } from "@/types";

export const DoctorAppointmentsPageHeaderContainer = ({
  className,
}: DoctorAppointmentsPageHeaderContainerProps) => {
  const [isNewModalOpen, setIsNewModalOpen] = useState(false);

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className={className}>
      <DoctorAppointmentsPageHeader
        onOpenNewAppointmentModal={() => setIsNewModalOpen(true)}
        onPrintList={handlePrint}
      />
      <DoctorNewAppointmentModal
        isOpen={isNewModalOpen}
        onClose={() => setIsNewModalOpen(false)}
      />
    </div>
  );
};

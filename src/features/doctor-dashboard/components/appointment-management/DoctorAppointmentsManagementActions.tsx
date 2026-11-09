"use client";

import { useState } from "react";
import { DoctorAppointmentsPageHeader } from "./DoctorAppointmentsPageHeader";
import { DoctorAppointmentsDateNav } from "./DoctorAppointmentsDateNav";
import { DoctorNewAppointmentModal } from "./DoctorNewAppointmentModal";
import type { BaseComponentProps } from "@/types";

export const DoctorAppointmentsManagementActions = ({ className }: BaseComponentProps) => {
  const [isNewModalOpen, setIsNewModalOpen] = useState(false);
  const [currentDateText, setCurrentDateText] = useState("پنج‌شنبه ۱۵ آبان ۱۴۰۴");

  const handlePrint = () => {
    window.print();
  };

  const handlePreviousDay = () => {
    setCurrentDateText("چهارشنبه ۱۴ آبان ۱۴۰۴");
  };

  const handleNextDay = () => {
    setCurrentDateText("جمعه ۱۶ آبان ۱۴۰۴");
  };

  const handleToday = () => {
    setCurrentDateText("پنج‌شنبه ۱۵ آبان ۱۴۰۴");
  };

  return (
    <div className={`flex flex-col gap-5 ${className ?? ""}`}>
      <DoctorAppointmentsPageHeader
        onOpenNewAppointmentModal={() => setIsNewModalOpen(true)}
        onPrintList={handlePrint}
      />

      <DoctorAppointmentsDateNav
        currentDateText={currentDateText}
        onPreviousDay={handlePreviousDay}
        onNextDay={handleNextDay}
        onToday={handleToday}
      />

      <DoctorNewAppointmentModal
        isOpen={isNewModalOpen}
        onClose={() => setIsNewModalOpen(false)}
      />
    </div>
  );
};


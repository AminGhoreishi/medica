"use client";

import { useState } from "react";
import { DoctorAppointmentsPageHeader } from "./DoctorAppointmentsPageHeader";
import { DoctorAppointmentsStatsBar } from "./DoctorAppointmentsStatsBar";
import { DoctorAppointmentsDateNav } from "./DoctorAppointmentsDateNav";
import { DoctorNewAppointmentModal } from "./DoctorNewAppointmentModal";
import { DoctorAppointmentsSection } from "../appointments";
import type { DoctorAppointmentsManagementContainerProps } from "@/types";

export const DoctorAppointmentsManagementContainer = ({
  searchParams,
  className,
}: DoctorAppointmentsManagementContainerProps) => {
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
    <div className={`flex flex-col gap-6 max-w-6xl mx-auto pb-10 ${className ?? ""}`}>
      <DoctorAppointmentsPageHeader
        onOpenNewAppointmentModal={() => setIsNewModalOpen(true)}
        onPrintList={handlePrint}
      />

      <DoctorAppointmentsStatsBar />

      <DoctorAppointmentsDateNav
        currentDateText={currentDateText}
        onPreviousDay={handlePreviousDay}
        onNextDay={handleNextDay}
        onToday={handleToday}
      />

      <div className="rounded-2xl border border-slate-100 bg-white p-5 sm:p-6 shadow-2xs flex flex-col gap-5">
        <DoctorAppointmentsSection searchParams={searchParams} />
      </div>

      <DoctorNewAppointmentModal
        isOpen={isNewModalOpen}
        onClose={() => setIsNewModalOpen(false)}
      />
    </div>
  );
};

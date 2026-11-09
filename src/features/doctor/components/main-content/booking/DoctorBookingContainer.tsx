"use client";

import { useState } from "react";
import { DoctorBookingHeader } from "./DoctorBookingHeader";
import { DoctorBookingMonthNav } from "./DoctorBookingMonthNav";
import { DoctorBookingDaysGrid } from "./DoctorBookingDaysGrid";
import { DoctorBookingLegend } from "./DoctorBookingLegend";
import { DoctorBookingTimeSlots } from "./DoctorBookingTimeSlots";
import { DoctorBookingConfirmButton } from "./DoctorBookingConfirmButton";
import { DoctorBookingModal } from "./DoctorBookingModal";
import { useDoctorBookingCalendar } from "../../../hooks";
import type { DoctorBookingContainerProps } from "@/types";

export const DoctorBookingContainer = ({
  schedule,
  doctorName,
  doctorSlug,
  bookedSlots,
  className,
}: DoctorBookingContainerProps) => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  console.log("bookedSlots" , bookedSlots);
  

  const {
    activeMonthTitle,
    monthDays,
    selectedDate,
    selectedDateTitle,
    currentDaySlots,
    selectedSlotId,
    selectedSlot,
    isBookingDisabled,
    canGoPrevious,
    handlePreviousMonth,
    handleNextMonth,
    handleSelectDay,
    handleSelectSlot,
  } = useDoctorBookingCalendar({ schedule, bookedSlots });

  const handleConfirm = () => {
    if (!selectedSlot?.isAvailable) {
      return;
    }
    setIsModalOpen(true);
  };

  return (
    <section
      id="booking"
      className={`rounded-2xl sm:rounded-3xl border border-sky-100 bg-white p-5 sm:p-6 shadow-2xs flex flex-col gap-5 sm:gap-6 scroll-mt-24 ${
        className ?? ""
      }`}
    >
      <DoctorBookingHeader />

      {schedule && !schedule.isBookingActive && (
        <div className="rounded-2xl bg-amber-50 p-4 border border-amber-200 text-xs sm:text-sm text-amber-800 text-center font-medium">
          در حال حاضر نوبت‌دهی آنلاین برای این پزشک غیرفعال است.
        </div>
      )}

      <DoctorBookingMonthNav
        monthTitle={activeMonthTitle}
        onPreviousMonth={handlePreviousMonth}
        onNextMonth={handleNextMonth}
        canGoPrevious={canGoPrevious}
        canGoNext={true}
      />

      <DoctorBookingDaysGrid
        days={monthDays}
        selectedDate={selectedDate}
        onSelectDay={handleSelectDay}
      />

      <DoctorBookingLegend />

      <DoctorBookingTimeSlots
        selectedDateTitle={selectedDateTitle}
        slots={currentDaySlots}
        selectedSlotId={selectedSlotId}
        onSelectSlot={handleSelectSlot}
      />

      <DoctorBookingConfirmButton
        isDisabled={isBookingDisabled}
        onConfirm={handleConfirm}
      />

      <DoctorBookingModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        doctorName={doctorName}
        doctorSlug={doctorSlug}
        selectedDate={selectedDate}
        selectedTime={selectedSlot?.time}
      />
    </section>
  );
};

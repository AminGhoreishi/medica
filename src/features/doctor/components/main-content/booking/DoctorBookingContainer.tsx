"use client";

import { useMemo, useState } from "react";
import { DoctorBookingHeader } from "./DoctorBookingHeader";
import { DoctorBookingMonthNav } from "./DoctorBookingMonthNav";
import { DoctorBookingDaysGrid } from "./DoctorBookingDaysGrid";
import { DoctorBookingLegend } from "./DoctorBookingLegend";
import { DoctorBookingTimeSlots } from "./DoctorBookingTimeSlots";
import { DoctorBookingConfirmButton } from "./DoctorBookingConfirmButton";
import { DoctorBookingModal } from "./DoctorBookingModal";
import {
  generateJalaaliMonthDays,
  generateSlotsFromSchedule,
  getCurrentJalaaliDate,
  getJalaaliMonthTitle,
} from "@/utils";
import type { DoctorBookingContainerProps } from "@/types";

export const DoctorBookingContainer = ({
  schedule,
  doctorName,
  doctorSlug,
  className,
}: DoctorBookingContainerProps) => {
  const today = useMemo(() => getCurrentJalaaliDate(), []);
  const [currentYear, setCurrentYear] = useState<number>(today.year);
  const [currentMonth, setCurrentMonth] = useState<number>(today.month);
  const [selectedDate, setSelectedDate] = useState<string>(today.dateStr);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedSlotId, setSelectedSlotId] = useState<string>(() => {
    if (schedule) {
      return generateSlotsFromSchedule(today.dateStr, schedule)[0]?.id ?? "";
    }
    return "";
  });

  const monthDays = useMemo(
    () => generateJalaaliMonthDays(currentYear, currentMonth, schedule),
    [currentYear, currentMonth, schedule]
  );

  const activeMonthTitle = getJalaaliMonthTitle(currentYear, currentMonth);

  const currentDaySlots = useMemo(
    () => generateSlotsFromSchedule(selectedDate, schedule),
    [schedule, selectedDate]
  );

  const selectedDayItem = monthDays.find((day) => day.date === selectedDate);
  const selectedDateTitle = selectedDayItem
    ? `${selectedDayItem.persianDayNumber} ${activeMonthTitle}`
    : activeMonthTitle;

  const handleSelectDay = (date: string) => {
    setSelectedDate(date);
    const daySlots = generateSlotsFromSchedule(date, schedule);
    setSelectedSlotId(daySlots[0]?.id ?? "");
  };

  const handleSelectSlot = (slotId: string) => {
    setSelectedSlotId(slotId);
  };

  const canGoPrevious =
    currentYear > today.year ||
    (currentYear === today.year && currentMonth > today.month);

  const handlePreviousMonth = () => {
    if (!canGoPrevious) {
      return;
    }
    if (currentMonth === 1) {
      setCurrentYear((prev) => prev - 1);
      setCurrentMonth(12);
      return;
    }
    setCurrentMonth((prev) => prev - 1);
  };

  const handleNextMonth = () => {
    if (currentMonth === 12) {
      setCurrentYear((prev) => prev + 1);
      setCurrentMonth(1);
      return;
    }
    setCurrentMonth((prev) => prev + 1);
  };

  const handleConfirm = () => {
    if (!selectedSlotId) {
      return;
    }
    setIsModalOpen(true);
  };

  const isBookingDisabled =
    Boolean(schedule && !schedule.isBookingActive) ||
    !selectedSlotId ||
    currentDaySlots.length === 0;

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
        selectedTime={currentDaySlots.find((s) => s.id === selectedSlotId)?.time}
      />
    </section>
  );
};

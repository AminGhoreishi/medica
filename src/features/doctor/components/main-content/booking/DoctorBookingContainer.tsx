"use client";

import { useMemo, useState } from "react";
import { DoctorBookingHeader } from "./DoctorBookingHeader";
import { DoctorBookingMonthNav } from "./DoctorBookingMonthNav";
import { DoctorBookingDaysGrid } from "./DoctorBookingDaysGrid";
import { DoctorBookingLegend } from "./DoctorBookingLegend";
import { DoctorBookingTimeSlots } from "./DoctorBookingTimeSlots";
import { DoctorBookingConfirmButton } from "./DoctorBookingConfirmButton";
import { DEFAULT_BOOKING_SLOTS_MAP } from "../../../constants";
import { generateJalaaliMonthDays, getJalaaliMonthTitle } from "@/utils";
import type { DoctorBookingContainerProps } from "@/types";

export const DoctorBookingContainer = ({
  initialDate = "1404-08-15",
  slotsMap = DEFAULT_BOOKING_SLOTS_MAP,
  onConfirmBooking,
  className,
}: DoctorBookingContainerProps) => {
  const [currentYear, setCurrentYear] = useState<number>(1404);
  const [currentMonth, setCurrentMonth] = useState<number>(8);
  const [selectedDate, setSelectedDate] = useState<string>(initialDate);
  const [selectedSlotId, setSelectedSlotId] = useState<string>("slot-5");

  const monthDays = useMemo(
    () => generateJalaaliMonthDays(currentYear, currentMonth),
    [currentYear, currentMonth]
  );

  const activeMonthTitle = getJalaaliMonthTitle(currentYear, currentMonth);
  const currentDaySlots =
    slotsMap[selectedDate] ?? DEFAULT_BOOKING_SLOTS_MAP["1404-08-15"] ?? [];

  const selectedDayItem = monthDays.find((day) => day.date === selectedDate);
  const selectedDateTitle = selectedDayItem
    ? `${selectedDayItem.persianDayNumber} ${activeMonthTitle}`
    : activeMonthTitle;

  const handleSelectDay = (date: string) => {
    setSelectedDate(date);
    const daySlots = slotsMap[date] ?? DEFAULT_BOOKING_SLOTS_MAP["1404-08-15"] ?? [];
    setSelectedSlotId(daySlots[0]?.id ?? "");
  };

  const handleSelectSlot = (slotId: string) => {
    setSelectedSlotId(slotId);
  };

  const handlePreviousMonth = () => {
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
    onConfirmBooking?.(selectedDate, selectedSlotId);
  };

  return (
    <section
      id="booking"
      className={`rounded-2xl sm:rounded-3xl border border-sky-100 bg-white p-5 sm:p-6 shadow-2xs flex flex-col gap-5 sm:gap-6 scroll-mt-24 ${
        className ?? ""
      }`}
    >
      <DoctorBookingHeader />

      <DoctorBookingMonthNav
        monthTitle={activeMonthTitle}
        onPreviousMonth={handlePreviousMonth}
        onNextMonth={handleNextMonth}
        canGoPrevious={true}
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
        isDisabled={!selectedSlotId || currentDaySlots.length === 0}
        onConfirm={handleConfirm}
      />
    </section>
  );
};

"use client";

import { useMemo, useState } from "react";
import {
  generateJalaaliMonthDays,
  generateSlotsFromSchedule,
  getCurrentJalaaliDate,
  getJalaaliMonthTitle,
} from "@/utils";
import type {
  UseDoctorBookingCalendarOptions,
  UseDoctorBookingCalendarReturn,
} from "@/types";

export const useDoctorBookingCalendar = ({
  schedule,
  bookedSlots,
}: UseDoctorBookingCalendarOptions): UseDoctorBookingCalendarReturn => {
  const today = useMemo(() => getCurrentJalaaliDate(), []);
  const [currentYear, setCurrentYear] = useState<number>(today.year);
  const [currentMonth, setCurrentMonth] = useState<number>(today.month);
  const [selectedDate, setSelectedDate] = useState<string>(today.dateStr);

  const monthDays = useMemo(
    () => generateJalaaliMonthDays(currentYear, currentMonth, schedule, bookedSlots),
    [currentYear, currentMonth, schedule, bookedSlots]
  );

  const activeMonthTitle = getJalaaliMonthTitle(currentYear, currentMonth);

  const currentDaySlots = useMemo(
    () => generateSlotsFromSchedule(selectedDate, schedule, bookedSlots),
    [schedule, selectedDate, bookedSlots]
  );

  const [selectedSlotId, setSelectedSlotId] = useState<string>(() => {
    if (schedule) {
      const initialSlots = generateSlotsFromSchedule(today.dateStr, schedule, bookedSlots);
      const firstAvailable = initialSlots.find((slot) => slot.isAvailable);
      return firstAvailable?.id ?? "";
    }
    return "";
  });

  const selectedSlot = currentDaySlots.find((slot) => slot.id === selectedSlotId);

  const selectedDayItem = monthDays.find((day) => day.date === selectedDate);
  const selectedDateTitle = selectedDayItem
    ? `${selectedDayItem.persianDayNumber} ${activeMonthTitle}`
    : activeMonthTitle;

  const handleSelectDay = (date: string) => {
    setSelectedDate(date);
    const daySlots = generateSlotsFromSchedule(date, schedule, bookedSlots);
    const firstAvailable = daySlots.find((slot) => slot.isAvailable);
    setSelectedSlotId(firstAvailable?.id ?? "");
  };

  const handleSelectSlot = (slotId: string) => {
    const targetSlot = currentDaySlots.find((slot) => slot.id === slotId);
    if (!targetSlot?.isAvailable) {
      return;
    }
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

  const isBookingDisabled =
    Boolean(schedule && !schedule.isBookingActive) ||
    !selectedSlotId ||
    !selectedSlot?.isAvailable ||
    currentDaySlots.length === 0;

  return {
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
  };
};


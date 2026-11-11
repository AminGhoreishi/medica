import { jalaaliMonthLength, toGregorian, toJalaali } from "jalaali-js";
import { toEnglishDigits } from "./format";
import type {
  DoctorBookingDayItem,
  DoctorBookingDayState,
  DoctorBookingTimeSlot,
  IDoctorSchedule,
  DayOfWeekId,
  CurrentJalaaliDate,
  BookedSlotItem,
} from "@/types";

export const PERSIAN_MONTH_NAMES = [
  "فروردین",
  "اردیبهشت",
  "خرداد",
  "تیر",
  "مرداد",
  "شهریور",
  "مهر",
  "آبان",
  "آذر",
  "دی",
  "بهمن",
  "اسفند",
] as const;

export const DAY_WEEK_IDS: readonly DayOfWeekId[] = [
  "saturday",
  "sunday",
  "monday",
  "tuesday",
  "wednesday",
  "thursday",
  "friday",
] as const;

export const toPersianDigits = (value: number | string): string => {
  const persianDigits = ["۰", "۱", "۲", "۳", "۴", "۵", "۶", "۷", "۸", "۹"];
  return String(value).replace(/\d/g, (match) => persianDigits[Number(match)] ?? match);
};

export const getJalaaliMonthTitle = (year: number, month: number): string => {
  const monthName = PERSIAN_MONTH_NAMES[month - 1] ?? "";
  return `${monthName} ${toPersianDigits(year)}`;
};

export const getCurrentJalaaliDate = (): CurrentJalaaliDate => {
  const today = toJalaali(new Date());
  const formattedMonth = String(today.jm).padStart(2, "0");
  const formattedDay = String(today.jd).padStart(2, "0");
  return {
    year: today.jy,
    month: today.jm,
    day: today.jd,
    dateStr: `${today.jy}-${formattedMonth}-${formattedDay}`,
  };
};

export const getDayOfWeekId = (year: number, month: number, day: number): DayOfWeekId => {
  const { gy, gm, gd } = toGregorian(year, month, day);
  const startDayGregorian = new Date(gy, gm - 1, gd).getDay();
  const weekDayIndex = (startDayGregorian + 1) % 7;
  return DAY_WEEK_IDS[weekDayIndex] ?? "saturday";
};

const PERSIAN_DAY_OF_WEEK_NAMES: Record<DayOfWeekId, string> = {
  saturday: "شنبه",
  sunday: "یکشنبه",
  monday: "دوشنبه",
  tuesday: "سه‌شنبه",
  wednesday: "چهارشنبه",
  thursday: "پنج‌شنبه",
  friday: "جمعه",
};

export const getAdjacentJalaaliDate = (dateStr: string, offsetDays: number): string => {
  const parts = dateStr.replace(/\//g, "-").split("-").map(Number);
  const jy = parts[0] ?? 1404;
  const jm = parts[1] ?? 1;
  const jd = parts[2] ?? 1;

  const { gy, gm, gd } = toGregorian(jy, jm, jd);
  const targetDate = new Date(gy, gm - 1, gd + offsetDays);
  const j = toJalaali(targetDate);

  const formattedMonth = String(j.jm).padStart(2, "0");
  const formattedDay = String(j.jd).padStart(2, "0");
  return `${j.jy}-${formattedMonth}-${formattedDay}`;
};

export const formatJalaaliFullText = (dateStr: string): string => {
  const parts = dateStr.replace(/\//g, "-").split("-").map(Number);
  const jy = parts[0] ?? 1404;
  const jm = parts[1] ?? 1;
  const jd = parts[2] ?? 1;

  const dayOfWeekId = getDayOfWeekId(jy, jm, jd);
  const dayName = PERSIAN_DAY_OF_WEEK_NAMES[dayOfWeekId] ?? "";
  const monthName = PERSIAN_MONTH_NAMES[jm - 1] ?? "";

  return `${dayName} ${toPersianDigits(jd)} ${monthName} ${toPersianDigits(jy)}`;
};

export const generateSlotsFromSchedule = (
  dateStr: string,
  schedule?: IDoctorSchedule | null,
  bookedSlots?: readonly BookedSlotItem[]
): DoctorBookingTimeSlot[] => {
  if (!schedule?.days?.length) {
    return [];
  }

  const parts = dateStr.split("-").map(Number);
  const year = parts[0] ?? 1404;
  const month = parts[1] ?? 1;
  const day = parts[2] ?? 1;

  const dayOfWeekId = getDayOfWeekId(year, month, day);

  const isVacation = schedule.vacations?.some((v) => {
    const normalizedVDate = v.date.replace(/\//g, "-");
    return normalizedVDate === dateStr || v.date === dateStr;
  });

  if (isVacation) {
    return [];
  }

  const dayConfig = schedule.days.find((d) => d.id === dayOfWeekId);
  if (!dayConfig || !dayConfig.isActive || !dayConfig.shifts?.length) {
    return [];
  }

  const duration = Math.max(5, schedule.generalSettings?.visitDurationMinutes || 20);
  const gap = Math.max(0, schedule.generalSettings?.gapMinutes || 0);
  const step = duration + gap;

  const slots: DoctorBookingTimeSlot[] = [];

  for (const shift of dayConfig.shifts) {
    const [startH = 9, startM = 0] = shift.startTime.split(":").map(Number);
    const [endH = 14, endM = 0] = shift.endTime.split(":").map(Number);

    const startTotal = startH * 60 + startM;
    const endTotal = endH * 60 + endM;

    for (let current = startTotal; current + duration <= endTotal; current += step) {
      const h = String(Math.floor(current / 60)).padStart(2, "0");
      const m = String(current % 60).padStart(2, "0");
      const timeStr = `${h}:${m}`;

      const isBooked = bookedSlots?.some(
        (booked) =>
          booked.jalaliDate === dateStr &&
          toEnglishDigits(booked.timeSlot) === toEnglishDigits(timeStr)
      );

      slots.push({
        id: `slot-${dateStr}-${timeStr}`,
        time: toPersianDigits(timeStr),
        isAvailable: !isBooked,
      });
    }
  }

  return slots;
};

export const generateJalaaliMonthDays = (
  year: number,
  month: number,
  schedule?: IDoctorSchedule | null,
  bookedSlots?: readonly BookedSlotItem[]
): DoctorBookingDayItem[] => {
  const daysInMonth = jalaaliMonthLength(year, month);
  const { gy, gm, gd } = toGregorian(year, month, 1);
  const startDayGregorian = new Date(gy, gm - 1, gd).getDay();
  const startWeekDayIndex = (startDayGregorian + 1) % 7;

  const result: DoctorBookingDayItem[] = [];

  for (let empty = 0; empty < startWeekDayIndex; empty++) {
    result.push({
      date: `empty-${year}-${month}-${empty}`,
      dayNumber: 0,
      persianDayNumber: "",
      status: "holiday",
    });
  }

  for (let day = 1; day <= daysInMonth; day++) {
    const weekDay = (startWeekDayIndex + day - 1) % 7;
    const formattedMonth = String(month).padStart(2, "0");
    const formattedDay = String(day).padStart(2, "0");
    const dateStr = `${year}-${formattedMonth}-${formattedDay}`;

    let status: DoctorBookingDayState;

    if (schedule) {
      const dayOfWeekId = DAY_WEEK_IDS[weekDay] ?? "saturday";
      const isVacation = schedule.vacations?.some((v) => {
        const normalized = v.date.replace(/\//g, "-");
        return normalized === dateStr || v.date === dateStr;
      });
      const dayConfig = schedule.days?.find((d) => d.id === dayOfWeekId);
      const isDayActive = Boolean(dayConfig?.isActive && dayConfig.shifts?.length);

      if (isVacation || !isDayActive) {
        status = "holiday";
      } else {
        const daySlots = generateSlotsFromSchedule(dateStr, schedule, bookedSlots);
        const hasSlots = daySlots.length > 0;
        const allBooked = hasSlots && daySlots.every((slot) => !slot.isAvailable);
        status = allBooked ? "full" : hasSlots ? "available" : "holiday";
      }
    } else {
      const isHoliday = weekDay === 5 || weekDay === 6;
      status = isHoliday ? "holiday" : "available";
    }

    result.push({
      date: dateStr,
      dayNumber: day,
      persianDayNumber: toPersianDigits(day),
      status,
    });
  }

  return result;
};

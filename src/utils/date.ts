import { jalaaliMonthLength, toGregorian } from "jalaali-js";
import type { DoctorBookingDayItem } from "@/types";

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

export const toPersianDigits = (value: number | string): string => {
  const persianDigits = ["۰", "۱", "۲", "۳", "۴", "۵", "۶", "۷", "۸", "۹"];
  return String(value).replace(
    /\d/g,
    (match) => persianDigits[Number(match)] ?? match
  );
};

export const getJalaaliMonthTitle = (year: number, month: number): string => {
  const monthName = PERSIAN_MONTH_NAMES[month - 1] ?? "";
  return `${monthName} ${toPersianDigits(year)}`;
};

export const generateJalaaliMonthDays = (
  year: number,
  month: number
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
    const isHoliday = weekDay === 5 || weekDay === 6;
    const isFull = day === 16 || day === 17;
    const status = isHoliday ? "holiday" : isFull ? "full" : "available";
    const formattedMonth = String(month).padStart(2, "0");
    const formattedDay = String(day).padStart(2, "0");

    result.push({
      date: `${year}-${formattedMonth}-${formattedDay}`,
      dayNumber: day,
      persianDayNumber: toPersianDigits(day),
      status,
    });
  }

  return result;
};

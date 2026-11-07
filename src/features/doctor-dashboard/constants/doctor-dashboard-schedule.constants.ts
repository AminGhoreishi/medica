import type { DoctorWeeklyScheduleData, DoctorDayScheduleItem } from "@/types";

export const DEFAULT_WEEKLY_SCHEDULE_DAYS: readonly DoctorDayScheduleItem[] = [
  {
    id: "saturday",
    dayName: "شنبه",
    isActive: true,
    shifts: [
      { startTime: "09:00", endTime: "14:00" },
      { startTime: "16:00", endTime: "20:00" },
    ],
  },
  {
    id: "sunday",
    dayName: "یکشنبه",
    isActive: true,
    shifts: [
      { startTime: "09:00", endTime: "14:00" },
      { startTime: "16:00", endTime: "20:00" },
    ],
  },
  {
    id: "monday",
    dayName: "دوشنبه",
    isActive: true,
    shifts: [
      { startTime: "09:00", endTime: "14:00" },
      { startTime: "16:00", endTime: "20:00" },
    ],
  },
  {
    id: "tuesday",
    dayName: "سه‌شنبه",
    isActive: true,
    shifts: [
      { startTime: "09:00", endTime: "14:00" },
      { startTime: "16:00", endTime: "20:00" },
    ],
  },
  {
    id: "wednesday",
    dayName: "چهارشنبه",
    isActive: true,
    shifts: [{ startTime: "09:00", endTime: "14:00" }],
  },
  {
    id: "thursday",
    dayName: "پنج‌شنبه",
    isActive: false,
    shifts: [{ startTime: "09:00", endTime: "13:00" }],
  },
  {
    id: "friday",
    dayName: "جمعه",
    isActive: false,
    shifts: [],
  },
];

export const DEFAULT_SCHEDULE_DATA: DoctorWeeklyScheduleData = {
  isBookingActive: true,
  generalSettings: {
    visitDurationMinutes: 20,
    gapMinutes: 5,
    maxPatientsPerSlot: 1,
  },
  days: [...DEFAULT_WEEKLY_SCHEDULE_DAYS],
  vacations: [
    { id: "vac-1", date: "1404/09/10", reason: "شرکت در سمینار پزشکی" },
    { id: "vac-2", date: "1404/09/25", reason: "تعطیلی سالانه مطب" },
  ],
};

export const VISIT_DURATION_OPTIONS: readonly {
  label: string;
  value: number;
}[] = [
  { label: "۱۵ دقیقه", value: 15 },
  { label: "۲۰ دقیقه", value: 20 },
  { label: "۳۰ دقیقه", value: 30 },
  { label: "۴۵ دقیقه", value: 45 },
  { label: "۶۰ دقیقه", value: 60 },
];

export const GAP_MINUTES_OPTIONS: readonly {
  label: string;
  value: number;
}[] = [
  { label: "بدون وقفه", value: 0 },
  { label: "۵ دقیقه", value: 5 },
  { label: "۱۰ دقیقه", value: 10 },
  { label: "۱۵ دقیقه", value: 15 },
];

export const MAX_PATIENTS_OPTIONS: readonly {
  label: string;
  value: number;
}[] = [
  { label: "۱ نفر در هر نوبت", value: 1 },
  { label: "۲ نفر در هر نوبت", value: 2 },
  { label: "۳ نفر در هر نوبت", value: 3 },
];

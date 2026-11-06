import type { DoctorWeeklyScheduleData, DoctorDayScheduleItem } from "@/types";

export const DEFAULT_WEEKLY_SCHEDULE_DAYS: readonly DoctorDayScheduleItem[] = [
  {
    id: "saturday",
    dayName: "شنبه",
    isActive: true,
    shifts: [
      { startTime: "۰۹:۰۰", endTime: "۱۴:۰۰" },
      { startTime: "۱۶:۰۰", endTime: "۲۰:۰۰" },
    ],
  },
  {
    id: "sunday",
    dayName: "یکشنبه",
    isActive: true,
    shifts: [
      { startTime: "۰۹:۰۰", endTime: "۱۴:۰۰" },
      { startTime: "۱۶:۰۰", endTime: "۲۰:۰۰" },
    ],
  },
  {
    id: "monday",
    dayName: "دوشنبه",
    isActive: true,
    shifts: [
      { startTime: "۰۹:۰۰", endTime: "۱۴:۰۰" },
      { startTime: "۱۶:۰۰", endTime: "۲۰:۰۰" },
    ],
  },
  {
    id: "tuesday",
    dayName: "سه‌شنبه",
    isActive: true,
    shifts: [
      { startTime: "۰۹:۰۰", endTime: "۱۴:۰۰" },
      { startTime: "۱۶:۰۰", endTime: "۲۰:۰۰" },
    ],
  },
  {
    id: "wednesday",
    dayName: "چهارشنبه",
    isActive: true,
    shifts: [{ startTime: "۰۹:۰۰", endTime: "۱۴:۰۰" }],
  },
  {
    id: "thursday",
    dayName: "پنج‌شنبه",
    isActive: false,
    shifts: [{ startTime: "۰۹:۰۰", endTime: "۱۳:۰۰" }],
  },
  {
    id: "friday",
    dayName: "جمعه",
    isActive: false,
    shifts: [],
  },
];

export const DEFAULT_SCHEDULE_DATA: DoctorWeeklyScheduleData = {
  generalSettings: {
    visitDurationMinutes: 30,
    gapMinutes: 0,
    maxPatientsPerSlot: 1,
  },
  days: [...DEFAULT_WEEKLY_SCHEDULE_DAYS],
  vacations: [
    { id: "vac-1", date: "۱۴۰۴/۰۹/۱۰", reason: "شرکت در سمینار پزشکی" },
    { id: "vac-2", date: "۱۴۰۴/۰۹/۲۵", reason: "تعطیلی سالانه مطب" },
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

export const MAX_PATIENTS_OPTIONS: readonly {
  label: string;
  value: number;
}[] = [
  { label: "۱ نفر در هر نوبت", value: 1 },
  { label: "۲ نفر در هر نوبت", value: 2 },
  { label: "۳ نفر در هر نوبت", value: 3 },
];

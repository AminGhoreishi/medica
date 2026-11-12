import { z } from "zod";

const TIME_PATTERN = /^([01]\d|2[0-3]):([0-5]\d)$/;

const DAY_IDS = [
  "saturday",
  "sunday",
  "monday",
  "tuesday",
  "wednesday",
  "thursday",
  "friday",
] as const;

const shiftSchema = z.object({
  startTime: z
    .string()
    .trim()
    .regex(TIME_PATTERN, "فرمت ساعت شروع نامعتبر است (مثال: 09:00)"),
  endTime: z
    .string()
    .trim()
    .regex(TIME_PATTERN, "فرمت ساعت پایان نامعتبر است (مثال: 14:00)"),
});

const dayScheduleSchema = z.object({
  id: z.enum(DAY_IDS, { message: "شناسه روز نامعتبر است" }),
  dayName: z.string().trim().max(20, "نام روز نمی‌تواند بیشتر از ۲۰ کاراکتر باشد"),
  isActive: z.boolean(),
  shifts: z
    .array(shiftSchema)
    .max(5, "حداکثر ۵ شیفت برای هر روز مجاز است"),
});

const generalSettingsSchema = z.object({
  visitDurationMinutes: z
    .number()
    .int("مدت ویزیت باید عدد صحیح باشد")
    .min(5, "مدت ویزیت حداقل ۵ دقیقه است")
    .max(120, "مدت ویزیت حداکثر ۱۲۰ دقیقه است"),
  gapMinutes: z
    .number()
    .int("فاصله بین نوبت‌ها باید عدد صحیح باشد")
    .min(0, "فاصله بین نوبت‌ها نمی‌تواند منفی باشد")
    .max(60, "فاصله بین نوبت‌ها حداکثر ۶۰ دقیقه است"),
  maxPatientsPerSlot: z
    .number()
    .int("تعداد بیمار باید عدد صحیح باشد")
    .min(1, "حداقل ۱ بیمار در هر نوبت")
    .max(10, "حداکثر ۱۰ بیمار در هر نوبت"),
});

const vacationSchema = z.object({
  id: z.string().trim().max(50, "شناسه مرخصی بیش از حد طولانی است"),
  date: z.string().trim().max(30, "تاریخ مرخصی بیش از حد طولانی است"),
  reason: z
    .string()
    .trim()
    .max(200, "علت مرخصی نمی‌تواند بیشتر از ۲۰۰ کاراکتر باشد")
    .optional(),
});

export const doctorScheduleSchema = z.object({
  isBookingActive: z.boolean(),
  generalSettings: generalSettingsSchema,
  days: z
    .array(dayScheduleSchema)
    .length(7, "برنامه هفتگی باید شامل ۷ روز باشد"),
  vacations: z
    .array(vacationSchema)
    .max(50, "حداکثر ۵۰ مرخصی مجاز است"),
});


import { z } from "zod";
import { toEnglishDigits } from "@/utils";

const phoneRegex = /^09\d{9}$/;
const nationalCodeRegex = /^\d{10}$/;

export const bookingFormSchema = z.object({
  patientName: z
    .string()
    .trim()
    .min(2, "نام و نام خانوادگی باید حداقل ۲ کاراکتر باشد")
    .max(60, "نام و نام خانوادگی نمی‌تواند بیشتر از ۶۰ کاراکتر باشد"),
  patientPhone: z
    .string()
    .trim()
    .refine((val) => phoneRegex.test(toEnglishDigits(val)), {
      message: "شماره موبایل باید ۱۱ رقم و با ۰۹ شروع شود (مثال: ۰۹۱۲۳۴۵۶۷۸۹)",
    }),
  nationalCode: z
    .string()
    .trim()
    .optional()
    .refine((val) => !val || nationalCodeRegex.test(toEnglishDigits(val)), {
      message: "کد ملی باید ۱۰ رقم باشد",
    }),
  notes: z
    .string()
    .trim()
    .max(300, "توضیحات نمی‌تواند بیشتر از ۳۰۰ کاراکتر باشد")
    .optional(),
});

export const createAppointmentActionSchema = bookingFormSchema.extend({
  doctorSlug: z.string().trim().min(1, "شناسه پزشک الزامی است"),
  jalaliDate: z.string().trim().min(1, "تاریخ نوبت الزامی است"),
  timeSlot: z.string().trim().min(1, "ساعت نوبت الزامی است"),
});

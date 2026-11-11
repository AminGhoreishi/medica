import { z } from "zod";
import { toEnglishDigits } from "@/utils";

const phoneRegex = /^09\d{9}$/;
const nationalCodeRegex = /^\d{10}$/;

export const doctorNewAppointmentSchema = z.object({
  patientName: z
    .string()
    .trim()
    .min(2, "نام و نام خانوادگی باید حداقل ۲ کاراکتر باشد")
    .max(60, "نام و نام خانوادگی نمی‌تواند بیشتر از ۶۰ کاراکتر باشد"),
  patientPhone: z
    .string()
    .trim()
    .refine((val) => phoneRegex.test(toEnglishDigits(val)), {
      message: "شماره موبایل باید ۱۱ رقم و با ۰۹ شروع شود",
    }),
  nationalCode: z
    .string()
    .trim()
    .optional()
    .refine((val) => !val || nationalCodeRegex.test(toEnglishDigits(val)), {
      message: "کد ملی باید ۱۰ رقم باشد",
    }),
  timeSlot: z.string().trim().min(1, "ساعت نوبت الزامی است"),
  serviceType: z.string().trim().min(1, "نوع ویزیت الزامی است"),
  notes: z
    .string()
    .trim()
    .max(300, "یادداشت نمی‌تواند بیشتر از ۳۰۰ کاراکتر باشد")
    .optional(),
});


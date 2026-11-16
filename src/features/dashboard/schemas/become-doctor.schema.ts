import { z } from "zod";
import { toEnglishDigits } from "@/utils";

const medicalCodeRegex = /^\d{4,8}$/;
const phoneRegex = /^0\d{9,10}$/;

export const becomeDoctorSchema = z.object({
  medicalCouncilCode: z
    .string()
    .trim()
    .transform(toEnglishDigits)
    .pipe(
      z
        .string()
        .min(4, "کد نظام پزشکی باید حداقل ۴ رقم باشد")
        .max(8, "کد نظام پزشکی معتبر نیست")
        .regex(medicalCodeRegex, "کد نظام پزشکی فقط باید شامل اعداد باشد")
    ),
  specialtySlug: z.string().trim().min(1, "انتخاب تخصص الزامی است"),
  phone: z
    .string()
    .trim()
    .transform(toEnglishDigits)
    .pipe(
      z
        .string()
        .regex(phoneRegex, "شماره تماس باید با ۰ شروع شود (مثال: ۰۲۱۸۸۸۸۸۸۸۸ یا ۰۹۱۲۳۴۵۶۷۸۹)")
    ),
  address: z
    .string()
    .trim()
    .min(5, "نشانی مطب باید حداقل ۵ کاراکتر باشد")
    .max(400, "نشانی مطب نمی‌تواند بیشتر از ۴۰۰ کاراکتر باشد"),
  visitFee: z
    .string()
    .trim()
    .min(1, "هزینه ویزیت پایه الزامی است")
    .refine(
      (val) => {
        const clean = toEnglishDigits(val).replace(/\D/g, "");
        return clean.length > 0 && !isNaN(Number(clean)) && Number(clean) >= 0;
      },
      { message: "تعرفه ویزیت معتبر نیست" }
    ),
  bioSummary: z
    .string()
    .trim()
    .max(300, "خلاصه بیوگرافی نمی‌تواند بیشتر از ۳۰۰ کاراکتر باشد")
    .optional(),
});

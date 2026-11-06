import { z } from "zod";
import { toEnglishDigits } from "@/utils";

const passwordRegex = /^(?=.*[a-zA-Z])(?=.*\d)/;
const phoneRegex = /^09\d{9}$/;

export const registerSchema = z.object({
  role: z.enum(["doctor", "patient"]).optional(),
  firstName: z
    .string()
    .trim()
    .min(2, "نام باید حداقل ۲ کاراکتر باشد")
    .max(50, "نام نمی‌تواند بیشتر از ۵۰ کاراکتر باشد"),
  lastName: z
    .string()
    .trim()
    .min(2, "نام خانوادگی باید حداقل ۲ کاراکتر باشد")
    .max(50, "نام خانوادگی نمی‌تواند بیشتر از ۵۰ کاراکتر باشد"),
  phone: z
    .string()
    .trim()
    .transform(toEnglishDigits)
    .pipe(z.string().regex(phoneRegex, "شماره موبایل نامعتبر است (مثال: ۰۹۱۲۳۴۵۶۷۸۹)")),
  email: z.string().trim().email("ایمیل وارد شده نامعتبر است").optional().or(z.literal("")),
  password: z
    .string()
    .min(8, "رمز عبور باید حداقل ۸ کاراکتر باشد")
    .max(72, "رمز عبور نمی‌تواند بیشتر از ۷۲ کاراکتر باشد")
    .regex(passwordRegex, "رمز عبور باید حداقل ۸ کاراکتر و شامل حروف انگلیسی و عدد باشد"),
  acceptTerms: z.boolean().refine((val) => val === true, {
    message: "پذیرش قوانین و مقررات برای ثبت‌نام الزامی است",
  }),
});

export const loginSchema = z.object({
  identifier: z
    .string()
    .trim()
    .transform(toEnglishDigits)
    .pipe(z.string().min(1, "شماره موبایل یا ایمیل خود را وارد کنید")),
  password: z.string().min(1, "رمز عبور خود را وارد کنید"),
});

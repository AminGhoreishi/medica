import { z } from "zod";

export const contactMessageSchema = z.object({
  fullName: z
    .string()
    .trim()
    .min(3, "نام و نام خانوادگی باید حداقل ۳ کاراکتر باشد.")
    .max(80, "نام و نام خانوادگی نمی‌تواند بیش از ۸۰ کاراکتر باشد."),
  phone: z
    .string()
    .trim()
    .min(10, "شماره موبایل نامعتبر است.")
    .max(15, "شماره موبایل نامعتبر است."),
  subject: z
    .string()
    .trim()
    .min(2, "موضوع پیام را مشخص نمایید.")
    .max(60, "موضوع پیام طولانی است."),
  message: z
    .string()
    .trim()
    .min(10, "متن پیام باید حداقل ۱۰ کاراکتر باشد.")
    .max(1500, "متن پیام نمی‌تواند بیش از ۱۵۰۰ کاراکتر باشد."),
});

import { z } from "zod";

export const doctorProfileGalleryItemSchema = z.object({
  id: z.string().min(1, "شناسه تصویر الزامی است"),
  url: z.string().trim().min(1, "آدرس تصویر الزامی است"),
  title: z.string().trim().optional(),
});

export const doctorProfileSchema = z.object({
  bioSummary: z
    .string()
    .trim()
    .max(300, "خلاصه بیوگرافی نباید بیشتر از ۳۰۰ کاراکتر باشد"),
  bioFull: z
    .string()
    .trim()
    .max(3000, "بیوگرافی کامل نباید بیشتر از ۳۰۰۰ کاراکتر باشد"),
  phone: z.string().trim(),
  address: z
    .string()
    .trim()
    .max(500, "نشانی مطب نباید بیشتر از ۵۰۰ کاراکتر باشد"),
  visitFee: z.number().min(0, "هزینه ویزیت نمی‌تواند منفی باشد"),
  galleryImages: z.array(doctorProfileGalleryItemSchema),
});

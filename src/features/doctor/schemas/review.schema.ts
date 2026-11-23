import { z } from "zod";

export const createReviewSchema = z.object({
  doctorId: z.string().trim().min(1, "شناسه پزشک الزامی است"),
  doctorSlug: z.string().trim().min(1, "شناسه صفحه پزشک الزامی است"),
  rating: z
    .number()
    .int()
    .min(1, "لطفاً حداقل ۱ ستاره انتخاب کنید")
    .max(5, "امتیاز نمی‌تواند بیشتر از ۵ باشد"),
  comment: z
    .string()
    .trim()
    .min(5, "متن نظر باید حداقل ۵ کاراکتر باشد")
    .max(1000, "متن نظر نمی‌تواند بیشتر از ۱۰۰۰ کاراکتر باشد"),
});

import { z } from "zod";

export const updateUserProfileSchema = z
  .object({
    name: z
      .string()
      .trim()
      .min(2, "نام باید حداقل ۲ حرف باشد")
      .max(50, "نام نمی‌تواند بیش از ۵۰ حرف باشد"),
    lastName: z
      .string()
      .trim()
      .min(2, "نام خانوادگی باید حداقل ۲ حرف باشد")
      .max(50, "نام خانوادگی نمی‌تواند بیش از ۵۰ حرف باشد"),
    email: z
      .string()
      .trim()
      .email("فرمت ایمیل نامعتبر است")
      .optional()
      .or(z.literal("")),
    currentPassword: z.string().optional().or(z.literal("")),
    newPassword: z.string().optional().or(z.literal("")),
    confirmNewPassword: z.string().optional().or(z.literal("")),
  })
  .refine(
    (data) => {
      if (data.newPassword && data.newPassword.length > 0) {
        return Boolean(data.currentPassword && data.currentPassword.length > 0);
      }
      return true;
    },
    {
      message: "جهت تغییر رمز عبور، وارد کردن رمز عبور فعلی الزامی است",
      path: ["currentPassword"],
    }
  )
  .refine(
    (data) => {
      if (data.newPassword && data.newPassword.length > 0) {
        return data.newPassword.length >= 6;
      }
      return true;
    },
    {
      message: "رمز عبور جدید باید حداقل ۶ کاراکتر باشد",
      path: ["newPassword"],
    }
  )
  .refine(
    (data) => {
      if (data.newPassword && data.newPassword.length > 0) {
        return data.newPassword === data.confirmNewPassword;
      }
      return true;
    },
    {
      message: "رمز عبور جدید با تکرار آن مطابقت ندارد",
      path: ["confirmNewPassword"],
    }
  );

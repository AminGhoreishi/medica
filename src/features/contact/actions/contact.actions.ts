"use server";

import { auth } from "@/auth";
import { connectToDatabase } from "@/lib/db";
import { checkRateLimit, getClientIp } from "@/lib/rate-limit";
import { ContactMessage } from "@/models/ContactMessage";
import { contactMessageSchema } from "../schemas";
import type { ApiResponse, SubmitContactMessageInput } from "@/types";

export const submitContactMessageAction = async (
  input: SubmitContactMessageInput
): Promise<ApiResponse<null>> => {
  const clientIp = await getClientIp();
  const rateLimit = checkRateLimit(`contact-submit-${clientIp}`, {
    limit: 5,
    windowMs: 15 * 60 * 1000,
  });

  if (!rateLimit.isAllowed) {
    return {
      success: false,
      data: null,
      message:
        "تعداد پیام‌های ارسالی شما بیش از حد مجاز است. لطفاً پس از دقایقی مجدداً تلاش فرمایید.",
    };
  }

  const parseResult = contactMessageSchema.safeParse(input);
  if (!parseResult.success) {
    const firstError =
      parseResult.error.issues[0]?.message || "اطلاعات ارسالی نامعتبر است.";
    return {
      success: false,
      data: null,
      message: firstError,
    };
  }

  const { fullName, phone, subject, message } = parseResult.data;

  try {
    const session = await auth();
    await connectToDatabase();

    await ContactMessage.create({
      userId: session?.user?.id || undefined,
      fullName,
      phone,
      subject,
      message,
      status: "pending",
    });

    return {
      success: true,
      data: null,
      message:
        "پیام شما با موفقیت ثبت شد. کارشناسان ما به زودی با شما تماس خواهند گرفت.",
    };
  } catch (error) {
    console.error("Error submitting contact message:", error);
    return {
      success: false,
      data: null,
      message: "خطایی در ثبت پیام رخ داد. لطفاً مجدداً تلاش نمایید.",
    };
  }
};

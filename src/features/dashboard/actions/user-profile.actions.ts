"use server";

import { revalidatePath } from "next/cache";
import bcrypt from "bcryptjs";
import { auth } from "@/auth";
import { connectToDatabase, checkRateLimit } from "@/lib";
import { User } from "@/models/User";
import { updateUserProfileSchema } from "../schemas";
import type { ApiResponse, UpdateUserProfileInput, UserProfileData } from "@/types";

export const updateUserProfileAction = async (
  input: UpdateUserProfileInput
): Promise<ApiResponse<UserProfileData | null>> => {
  const session = await auth();

  if (!session?.user?.id) {
    return {
      success: false,
      message: "لطفاً ابتدا وارد حساب کاربری خود شوید.",
      data: null,
    };
  }

  const rateLimitResult = checkRateLimit(`profile:update:${session.user.id}`, {
    limit: 5,
    windowMs: 60 * 1000,
  });

  if (!rateLimitResult.isAllowed) {
    return {
      success: false,
      message: `تعداد درخواست‌های شما بیش از حد مجاز است. لطفاً ${rateLimitResult.retryAfterSeconds} ثانیه دیگر دوباره امتحان کنید.`,
      data: null,
    };
  }

  const validation = updateUserProfileSchema.safeParse(input);

  if (!validation.success) {
    const firstError = validation.error.issues[0]?.message ?? "داده‌های ورودی نامعتبر است.";
    return {
      success: false,
      message: firstError,
      data: null,
    };
  }

  const validatedData = validation.data;

  try {
    await connectToDatabase();

    const user = await User.findById(session.user.id);

    if (!user) {
      return {
        success: false,
        message: "حساب کاربری یافت نشد.",
        data: null,
      };
    }

    if (validatedData.email && validatedData.email !== user.email) {
      const emailExists = await User.findOne({
        email: validatedData.email,
        _id: { $ne: user._id },
      });

      if (emailExists) {
        return {
          success: false,
          message: "این پست الکترونیک قبلاً توسط کاربر دیگری ثبت شده است.",
          data: null,
        };
      }
    }

    if (validatedData.newPassword) {
      const isPasswordValid = await bcrypt.compare(
        validatedData.currentPassword || "",
        user.password
      );

      if (!isPasswordValid) {
        return {
          success: false,
          message: "رمز عبور فعلی وارد شده نادرست است.",
          data: null,
        };
      }

      const salt = await bcrypt.genSalt(10);
      user.password = await bcrypt.hash(validatedData.newPassword, salt);
    }

    user.name = validatedData.name;
    user.lastName = validatedData.lastName;
    user.email = validatedData.email || undefined;

    await user.save();

    revalidatePath("/dashboard");
    revalidatePath("/dashboard/profile");

    return {
      success: true,
      message: "اطلاعات حساب کاربری با موفقیت به‌روزرسانی شد.",
      data: {
        id: String(user._id),
        name: user.name,
        lastName: user.lastName,
        phone: user.phone,
        email: user.email || "",
        role: user.role,
        createdAt: user.createdAt ? new Date(user.createdAt).toISOString() : undefined,
      },
    };
  } catch (error) {
    console.error("Error updating user profile:", error);
    return {
      success: false,
      message: "خطایی در ذخیره اطلاعات رخ داد. لطفاً دوباره تلاش کنید.",
      data: null,
    };
  }
};

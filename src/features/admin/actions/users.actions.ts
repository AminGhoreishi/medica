"use server";

import { revalidatePath } from "next/cache";
import { auth } from "@/auth";
import { connectToDatabase } from "@/lib/db";
import { User } from "@/models/User";
import type { ApiResponse, UpdateUserRoleInput } from "@/types";

export const updateUserRoleAction = async ({
  userId,
  role,
}: UpdateUserRoleInput): Promise<ApiResponse<null>> => {
  const session = await auth();

  if (!session?.user?.id || session.user.role !== "admin") {
    return {
      success: false,
      data: null,
      message: "دسترسی غیرمجاز است.",
    };
  }

  if (!userId) {
    return {
      success: false,
      data: null,
      message: "شناسه کاربر نامعتبر است.",
    };
  }

  if (session.user.id === userId) {
    return {
      success: false,
      data: null,
      message: "امکان تغییر نقش حساب کاربری فعال شما وجود ندارد.",
    };
  }

  if (role !== "user" && role !== "doctor" && role !== "admin") {
    return {
      success: false,
      data: null,
      message: "نقش کاربری انتخاب‌شده معتبر نیست.",
    };
  }

  try {
    await connectToDatabase();

    const user = await User.findById(userId);

    if (!user) {
      return {
        success: false,
        data: null,
        message: "کاربر مورد نظر یافت نشد.",
      };
    }

    user.role = role;
    await user.save();

    revalidatePath("/admin/users");
    revalidatePath("/admin/doctors");
    revalidatePath("/admin");

    return {
      success: true,
      data: null,
      message: "نقش کاربر با موفقیت بروزرسانی شد.",
    };
  } catch {
    return {
      success: false,
      data: null,
      message: "خطایی در بروزرسانی نقش کاربر رخ داد.",
    };
  }
};

export const deleteUserAction = async (
  userId: string
): Promise<ApiResponse<null>> => {
  const session = await auth();

  if (!session?.user?.id || session.user.role !== "admin") {
    return {
      success: false,
      data: null,
      message: "دسترسی غیرمجاز است.",
    };
  }

  if (!userId) {
    return {
      success: false,
      data: null,
      message: "شناسه کاربر نامعتبر است.",
    };
  }

  if (session.user.id === userId) {
    return {
      success: false,
      data: null,
      message: "امکان حذف حساب کاربری فعال شما وجود ندارد.",
    };
  }

  try {
    await connectToDatabase();

    const user = await User.findById(userId);

    if (!user) {
      return {
        success: false,
        data: null,
        message: "کاربر مورد نظر یافت نشد.",
      };
    }

    await User.findByIdAndDelete(userId);

    revalidatePath("/admin/users");
    revalidatePath("/admin/doctors");
    revalidatePath("/admin");

    return {
      success: true,
      data: null,
      message: "کاربر با موفقیت از سامانه حذف شد.",
    };
  } catch {
    return {
      success: false,
      data: null,
      message: "خطایی در حذف کاربر رخ داد.",
    };
  }
};


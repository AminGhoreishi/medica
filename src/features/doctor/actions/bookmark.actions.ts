"use server";

import { revalidatePath } from "next/cache";
import { auth } from "@/auth";
import { connectToDatabase } from "@/lib/db";
import { Bookmark } from "@/models/Bookmark";
import type { ToggleBookmarkResult } from "@/types";

export const setDoctorBookmarkAction = async (
  doctorId: string,
  targetState: boolean
): Promise<ToggleBookmarkResult> => {
  if (!doctorId) {
    return {
      success: false,
      isBookmarked: false,
      error: "شناسه پزشک نامعتبر است.",
    };
  }

  const session = await auth();

  if (!session?.user?.id) {
    return {
      success: false,
      isBookmarked: false,
      error: "لطفاً ابتدا وارد حساب کاربری خود شوید.",
    };
  }

  try {
    await connectToDatabase();

    if (targetState) {
      await Bookmark.updateOne(
        { userId: session.user.id, doctorId },
        { $setOnInsert: { userId: session.user.id, doctorId } },
        { upsert: true }
      );
      revalidatePath("/dashboard");
      revalidatePath("/dashboard/bookmarks");
      return {
        success: true,
        isBookmarked: true,
        message: "پزشک به لیست نشان‌ها اضافه شد.",
      };
    }

    await Bookmark.deleteOne({
      userId: session.user.id,
      doctorId,
    });

    revalidatePath("/dashboard");
    revalidatePath("/dashboard/bookmarks");
    return {
      success: true,
      isBookmarked: false,
      message: "پزشک از لیست نشان‌ها حذف شد.",
    };
  } catch (error) {
    console.error("Error setting doctor bookmark:", error);
    return {
      success: false,
      isBookmarked: false,
      error: "خطایی در ثبت نشان رخ داد. لطفاً مجدداً تلاش کنید.",
    };
  }
};

export const toggleDoctorBookmarkAction = async (
  doctorId: string
): Promise<ToggleBookmarkResult> => {
  if (!doctorId) {
    return {
      success: false,
      isBookmarked: false,
      error: "شناسه پزشک نامعتبر است.",
    };
  }

  const session = await auth();

  if (!session?.user?.id) {
    return {
      success: false,
      isBookmarked: false,
      error: "لطفاً ابتدا وارد حساب کاربری خود شوید.",
    };
  }

  try {
    await connectToDatabase();

    const existingBookmark = await Bookmark.findOne({
      userId: session.user.id,
      doctorId,
    });

    return setDoctorBookmarkAction(doctorId, !existingBookmark);
  } catch (error) {
    console.error("Error toggling bookmark:", error);
    return {
      success: false,
      isBookmarked: false,
      error: "خطایی در ثبت نشان رخ داد. لطفاً مجدداً تلاش کنید.",
    };
  }
};

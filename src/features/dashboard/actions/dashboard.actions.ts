"use server";

import { revalidatePath } from "next/cache";
import { auth } from "@/auth";
import { connectToDatabase } from "@/lib/db";
import { Bookmark } from "@/models/Bookmark";
import type { ApiResponse, DashboardSummary } from "@/types";

export const fetchDashboardDataAction = async (): Promise<ApiResponse<DashboardSummary | null>> => {
  return {
    data: null,
    success: true,
  };
};

export const removeUserBookmarkAction = async (
  doctorId: string
): Promise<ApiResponse<null>> => {
  if (!doctorId) {
    return {
      success: false,
      data: null,
      message: "شناسه پزشک نامعتبر است.",
    };
  }

  const session = await auth();

  if (!session?.user?.id) {
    return {
      success: false,
      data: null,
      message: "لطفاً ابتدا وارد حساب کاربری خود شوید.",
    };
  }

  try {
    await connectToDatabase();

    await Bookmark.deleteOne({
      userId: session.user.id,
      doctorId,
    });

    revalidatePath("/dashboard");
    revalidatePath("/dashboard/bookmarks");

    return {
      success: true,
      data: null,
      message: "پزشک از نشان‌ها حذف شد.",
    };
  } catch (error) {
    console.error("Error removing bookmark:", error);
    return {
      success: false,
      data: null,
      message: "خطایی در حذف نشان رخ داد.",
    };
  }
};

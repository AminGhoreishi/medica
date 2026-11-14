import { connection } from "next/server";
import { auth } from "@/auth";
import { connectToDatabase } from "@/lib/db";
import { Bookmark } from "@/models/Bookmark";
import { User } from "@/models/User";
import type { Types } from "mongoose";
import type {
  IDoctor,
  UserBookmarksData,
  UserDashboardFavoriteDoctorItem,
  UserDashboardProfileSummary,
} from "@/types";

const emptyProfile: UserDashboardProfileSummary = {
  name: "کاربر گرامی",
  phone: "شماره ثبت نشده",
  nationalCode: "ثبت نشده",
  isVerified: false,
};

export const getUserBookmarksData = async (): Promise<UserBookmarksData> => {
  await connection();
  const session = await auth();

  if (!session?.user?.id) {
    return {
      profile: emptyProfile,
      bookmarks: [],
    };
  }

  try {
    await connectToDatabase();

    const userDoc = await User.findById(session.user.id).lean();

    const fullName = userDoc
      ? `${userDoc.name} ${userDoc.lastName || ""}`.trim()
      : session.user.name || "کاربر گرامی";

    const profile: UserDashboardProfileSummary = {
      name: fullName,
      phone: userDoc?.phone || session.user.email || "شماره ثبت نشده",
      nationalCode: "ثبت نشده",
      avatarUrl: session.user.image || "",
      isVerified: Boolean(userDoc),
    };

    const userBookmarks = await Bookmark.find({ userId: session.user.id })
      .populate<{ doctorId: IDoctor & { _id: Types.ObjectId } }>("doctorId")
      .sort({ createdAt: -1 })
      .lean();

    const bookmarks: readonly UserDashboardFavoriteDoctorItem[] = userBookmarks
      .filter((b) => Boolean(b.doctorId))
      .map((b) => {
        const doc = b.doctorId;
        return {
          id: String(doc._id),
          name: doc.name,
          specialty: doc.specialty,
          avatarUrl: doc.imageUrl || "",
          rating: doc.rating || "۵.۰",
          location: doc.location || "تهران",
          nextAvailable: doc.firstAvailableDate || "بررسی در صفحه پزشک",
          slug: doc.slug,
        };
      });

    return {
      profile,
      bookmarks,
    };
  } catch (error) {
    console.error("Error fetching user bookmarks data:", error);
    return {
      profile: emptyProfile,
      bookmarks: [],
    };
  }
};

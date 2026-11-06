import { connectToDatabase } from "@/lib/db";
import { Doctor } from "@/models/Doctor";
import type { DoctorDashboardSessionUserParam, DoctorDashboardUser } from "@/types";

export const getDoctorDashboardUser = async (
  sessionUser?: DoctorDashboardSessionUserParam
): Promise<DoctorDashboardUser | null> => {
  if (!sessionUser?.name) {
    return null;
  }

  const rawName = sessionUser.name.trim();
  const displayName = rawName.startsWith("دکتر") ? rawName : `دکتر ${rawName}`;
  const fallbackAvatar = sessionUser.image || "/images/doctor-rezaei.jpg";

  try {
    await connectToDatabase();

    const nameWithoutPrefix = rawName.replace(/^دکتر\s+/, "");
    const doctorDoc = await Doctor.findOne({
      $or: [
        { name: displayName },
        { name: rawName },
        { name: { $regex: new RegExp(nameWithoutPrefix, "i") } },
      ],
    }).lean();

    if (doctorDoc) {
      return {
        name: doctorDoc.name,
        title: doctorDoc.specialty,
        avatarUrl: doctorDoc.imageUrl || fallbackAvatar,
        unreadNotificationsCount: 0,
      };
    }
  } catch {
    return {
      name: displayName,
      title: "پزشک متخصص",
      avatarUrl: fallbackAvatar,
      unreadNotificationsCount: 0,
    };
  }

  return {
    name: displayName,
    title: "پزشک متخصص",
    avatarUrl: fallbackAvatar,
    unreadNotificationsCount: 0,
  };
};

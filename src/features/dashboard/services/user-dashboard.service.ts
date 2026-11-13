import { connection } from "next/server";
import { auth } from "@/auth";
import { connectToDatabase } from "@/lib/db";
import { Appointment } from "@/models/Appointment";
import { User } from "@/models/User";
import { Bookmark } from "@/models/Bookmark";
import type {
  IAppointment,
  IDoctor,
  UserDashboardAppointmentItem,
  UserDashboardAppointmentStatus,
  UserDashboardData,
  UserDashboardFavoriteDoctorItem,
  UserDashboardProfileSummary,
  UserDashboardStatItem,
} from "@/types";

const mapAppointmentToItem = (raw: unknown): UserDashboardAppointmentItem => {
  const item = raw as Partial<IAppointment> & {
    _id?: unknown;
    doctorName?: string;
    clinicName?: string;
    clinicAddress?: string;
  };
  const doctor =
    typeof item.doctorId === "object" && item.doctorId !== null
      ? (item.doctorId as unknown as IDoctor)
      : undefined;

  const doctorName = doctor?.name || item.doctorName || "پزشک متخصص";
  const doctorSpecialty = doctor?.specialty || "پزشک متخصص";
  const doctorAvatar = doctor?.imageUrl || "";
  const doctorSlug = doctor?.slug || "";

  const status = (item.status as UserDashboardAppointmentStatus) || "confirmed";
  const statusLabel =
    status === "completed"
      ? "ویزیت انجام شد"
      : status === "cancelled"
      ? "لغو شده"
      : "تایید شده و قطعی";

  return {
    id: String(item._id || ""),
    doctorName,
    doctorSpecialty,
    doctorAvatar,
    doctorSlug,
    clinicName: item.clinicName || "مطب پزشک",
    clinicAddress:
      item.clinicAddress ||
      (doctor?.location ? `تهران، ${doctor.location}` : "آدرس مطب ثبت نشده است"),
    jalaliDate: item.jalaliDate || "",
    timeSlot: item.timeSlot || "",
    trackingCode: item.trackingCode || "",
    status,
    statusLabel,
    serviceType: item.serviceType || "ویزیت حضوری",
    fee: Number(item.fee) || 0,
  };
};

const createDashboardStats = (
  activeCount: number,
  completedCount: number,
  doctorsCount: number
): readonly UserDashboardStatItem[] => [
  {
    id: "active-appointments",
    label: "نوبت‌های فعال",
    value: activeCount > 0 ? `${activeCount.toLocaleString("fa-IR")} نوبت` : "۰ نوبت",
    description: activeCount > 0 ? "نوبت‌های پیش‌رو در سامانه" : "در حال حاضر نوبت فعالی ندارید",
    variant: "cyan",
  },
  {
    id: "completed-visits",
    label: "ویزیت‌های انجام‌شده",
    value: completedCount > 0 ? `${completedCount.toLocaleString("fa-IR")} ویزیت` : "۰ ویزیت",
    description: completedCount > 0 ? "سوابق مراجعات قبلی" : "تاکنون ویزیتی انجام نشده است",
    variant: "emerald",
  },
  {
    id: "available-doctors",
    label: "پزشکان متخصص",
    value: doctorsCount > 0 ? `${doctorsCount.toLocaleString("fa-IR")} پزشک` : "۰ پزشک",
    description: "متخصصان فعال جهت رزرو نوبت",
    variant: "indigo",
  },
  {
    id: "electronic-prescriptions",
    label: "نسخه‌های الکترونیک",
    value: completedCount > 0 ? `${completedCount.toLocaleString("fa-IR")} نسخه` : "۰ نسخه",
    description: completedCount > 0 ? "ثبت‌شده در پرونده سلامت" : "نسخه‌ای ثبت نشده است",
    variant: "amber",
  },
];

export const getUserDashboardData = async (): Promise<UserDashboardData> => {
  await connection();
  const session = await auth();

  const emptyProfile: UserDashboardProfileSummary = {
    name: session?.user?.name || "کاربر گرامی",
    phone: session?.user?.email || "شماره ثبت نشده",
    nationalCode: "ثبت نشده",
    avatarUrl: session?.user?.image || "",
    isVerified: Boolean(session?.user),
  };

  if (!session?.user?.id) {
    return {
      profile: emptyProfile,
      stats: createDashboardStats(0, 0, 0),
      upcomingAppointment: null,
      recentAppointments: [],
      favoriteDoctors: [],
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

    const filter = userDoc?.phone
      ? { $or: [{ userId: userDoc._id }, { patientPhone: userDoc.phone }] }
      : { userId: session.user.id };

    const rawAppointments = await Appointment.find(filter)
      .populate("doctorId")
      .sort({ appointmentDate: -1 })
      .limit(10)
      .lean();

    const userBookmarks = await Bookmark.find({ userId: session.user.id })
      .populate<{ doctorId: IDoctor & { _id: unknown } }>("doctorId")
      .sort({ createdAt: -1 })
      .lean();

    const favoriteDoctors: readonly UserDashboardFavoriteDoctorItem[] = userBookmarks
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

    if (rawAppointments.length === 0) {
      return {
        profile,
        stats: createDashboardStats(0, 0, favoriteDoctors.length),
        upcomingAppointment: null,
        recentAppointments: [],
        favoriteDoctors,
      };
    }

    const mappedAppointments = rawAppointments.map((raw) => mapAppointmentToItem(raw));

    const upcoming =
      mappedAppointments.find((app) => app.status === "confirmed" || app.status === "pending") ??
      null;

    const recent = mappedAppointments.filter((app) => app.id !== upcoming?.id);

    const activeCount = mappedAppointments.filter(
      (app) => app.status === "confirmed" || app.status === "pending"
    ).length;

    const completedCount = mappedAppointments.filter((app) => app.status === "completed").length;

    return {
      profile,
      stats: createDashboardStats(activeCount, completedCount, favoriteDoctors.length),
      upcomingAppointment: upcoming,
      recentAppointments: recent,
      favoriteDoctors,
    };
  } catch (error) {
    console.error("Error fetching user dashboard data:", error);
    return {
      profile: emptyProfile,
      stats: createDashboardStats(0, 0, 0),
      upcomingAppointment: null,
      recentAppointments: [],
      favoriteDoctors: [],
    };
  }
};

import { NextResponse } from "next/server";
import { auth } from "@/auth";
import { connectToDatabase } from "@/lib/db";
import { checkRateLimit } from "@/lib/rate-limit";
import { Appointment } from "@/models/Appointment";
import { User } from "@/models/User";
import type {
  ApiResponse,
  PopulatedAppointment,
  UserDashboardAppointmentItem,
  UserDashboardAppointmentsData,
  UserDashboardAppointmentsFilter,
  UserDashboardAppointmentStatus,
} from "@/types";

const getClientIpFromRequest = (request: Request): string => {
  const forwardedFor = request.headers.get("x-forwarded-for");
  if (forwardedFor) {
    const firstIp = forwardedFor.split(",")[0]?.trim();
    if (firstIp) {
      return firstIp;
    }
  }
  return request.headers.get("x-real-ip")?.trim() || "127.0.0.1";
};

export const GET = async (request: Request) => {
  try {
    const clientIp = getClientIpFromRequest(request);
    const rateLimit = checkRateLimit(`user-appointments-${clientIp}`, {
      limit: 60,
      windowMs: 60 * 1000,
    });

    if (!rateLimit.isAllowed) {
      return NextResponse.json(
        {
          success: false,
          data: null,
          message: "تعداد درخواست‌های شما بیش از حد مجاز است. لطفاً کمی صبر کنید.",
        },
        {
          status: 429,
          headers: {
            "Retry-After": rateLimit.retryAfterSeconds.toString(),
          },
        }
      );
    }

    const session = await auth();

    if (!session?.user?.id) {
      return NextResponse.json(
        {
          success: false,
          data: null,
          message: "لطفاً ابتدا وارد حساب کاربری خود شوید.",
        },
        { status: 401 }
      );
    }

    await connectToDatabase();

    const userDoc = await User.findById(session.user.id).select("phone").lean();

    const userFilter: Record<string, unknown> = userDoc?.phone
      ? { $or: [{ userId: session.user.id }, { patientPhone: userDoc.phone }] }
      : { userId: session.user.id };

    const { searchParams } = new URL(request.url);
    const rawStatus = searchParams.get("status");
    const status: UserDashboardAppointmentsFilter =
      rawStatus === "confirmed" || rawStatus === "completed" || rawStatus === "cancelled"
        ? rawStatus
        : "all";

    const statusQuery: Record<string, unknown> =
      status === "confirmed"
        ? { status: { $in: ["confirmed", "pending"] } }
        : status === "completed"
        ? { status: "completed" }
        : status === "cancelled"
        ? { status: { $in: ["cancelled", "cancel-request", "no-show"] } }
        : {};

    const pageParam = parseInt(searchParams.get("page") ?? "1", 10);
    const limitParam = parseInt(searchParams.get("limit") ?? "5", 10);

    const page = Number.isInteger(pageParam) && pageParam > 0 ? pageParam : 1;
    const limit =
      Number.isInteger(limitParam) && limitParam > 0 ? Math.min(limitParam, 50) : 5;
    const skip = (page - 1) * limit;

    const query: Record<string, unknown> = { ...userFilter, ...statusQuery };

    const [itemsDocs, totalFiltered, allCount, confirmedCount, completedCount, cancelledCount] =
      await Promise.all([
        Appointment.find(query)
          .populate("doctorId")
          .sort({ appointmentDate: -1, createdAt: -1 })
          .skip(skip)
          .limit(limit)
          .lean<PopulatedAppointment[]>(),
        Appointment.countDocuments(query),
        Appointment.countDocuments(userFilter),
        Appointment.countDocuments({
          ...userFilter,
          status: { $in: ["confirmed", "pending"] },
        }),
        Appointment.countDocuments({ ...userFilter, status: "completed" }),
        Appointment.countDocuments({
          ...userFilter,
          status: { $in: ["cancelled", "cancel-request", "no-show"] },
        }),
      ]);

    const totalPages = Math.ceil(totalFiltered / limit) || 1;

    const items: UserDashboardAppointmentItem[] = itemsDocs.map((doc) => {
      const doctor = doc.doctorId;

      const appointmentStatus: UserDashboardAppointmentStatus =
        doc.status === "completed"
          ? "completed"
          : doc.status === "cancelled" || doc.status === "cancel-request" || doc.status === "no-show"
          ? "cancelled"
          : doc.status === "pending"
          ? "pending"
          : "confirmed";

      const statusLabel =
        appointmentStatus === "completed"
          ? "ویزیت انجام شده"
          : appointmentStatus === "cancelled"
          ? "لغو شده"
          : appointmentStatus === "pending"
          ? "در انتظار بررسی"
          : "تأیید شده و فعال";

      return {
        id: doc._id.toString(),
        doctorName: doctor?.name || "پزشک متخصص",
        doctorSpecialty: doctor?.specialty || "پزشک متخصص",
        doctorAvatar: doctor?.imageUrl || "",
        doctorSlug: doctor?.slug || "",
        clinicName: "مطب پزشک",
        clinicAddress: doctor?.location ? `تهران، ${doctor.location}` : "آدرس ثبت نشده",
        jalaliDate: doc.jalaliDate || "",
        timeSlot: doc.timeSlot || "",
        trackingCode: doc.trackingCode || "",
        status: appointmentStatus,
        statusLabel,
        serviceType: doc.serviceType || "ویزیت حضوری",
        fee: Number(doc.fee) || 0,
      };
    });

    const responseData: UserDashboardAppointmentsData = {
      items,
      counts: {
        all: allCount,
        confirmed: confirmedCount,
        completed: completedCount,
        cancelled: cancelledCount,
      },
      pagination: {
        page,
        limit,
        totalItems: totalFiltered,
        totalPages,
      },
    };

    const response: ApiResponse<UserDashboardAppointmentsData> = {
      success: true,
      data: responseData,
      message: "نوبت‌ها با موفقیت دریافت شدند.",
    };

    return NextResponse.json(response);
  } catch (error) {
    if (
      typeof error === "object" &&
      error !== null &&
      "digest" in error &&
      typeof (error as { digest: string }).digest === "string" &&
      (error as { digest: string }).digest.startsWith("NEXT_")
    ) {
      throw error;
    }

    console.error("Error fetching user appointments in API route:", error);

    const errorResponse: ApiResponse<null> = {
      success: false,
      data: null,
      message: "خطایی در دریافت اطلاعات نوبت‌ها رخ داد.",
    };

    return NextResponse.json(errorResponse, { status: 500 });
  }
};

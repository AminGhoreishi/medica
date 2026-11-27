import { NextResponse } from "next/server";
import { auth } from "@/auth";
import { connectToDatabase } from "@/lib/db";
import { checkRateLimit } from "@/lib/rate-limit";
import { Appointment } from "@/models/Appointment";
import type {
  AdminAppointmentItem,
  AdminAppointmentsData,
  AdminAppointmentsFilterStatus,
  ApiResponse,
  PopulatedAppointment,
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

const extractDoctorInfo = (
  doctor: PopulatedAppointment["doctorId"]
): { name: string; specialty: string; slug?: string } => {
  if (doctor && typeof doctor === "object") {
    const name = "name" in doctor && typeof doctor.name === "string" ? doctor.name : "پزشک نامشخص";
    const specialty =
      "specialty" in doctor && typeof doctor.specialty === "string" ? doctor.specialty : "";
    const slug = "slug" in doctor && typeof doctor.slug === "string" ? doctor.slug : undefined;
    return { name, specialty, slug };
  }
  return { name: "پزشک نامشخص", specialty: "" };
};

export const GET = async (request: Request) => {
  try {
    const clientIp = getClientIpFromRequest(request);
    const rateLimit = checkRateLimit(`admin-appointments-${clientIp}`, {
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

    if (!session?.user?.id || session.user.role !== "admin") {
      return NextResponse.json(
        {
          success: false,
          data: null,
          message: "دسترسی غیرمجاز است.",
        },
        { status: 403 }
      );
    }

    await connectToDatabase();

    const { searchParams } = new URL(request.url);
    const rawStatus = searchParams.get("status");
    const status: AdminAppointmentsFilterStatus =
      rawStatus === "pending" ||
      rawStatus === "confirmed" ||
      rawStatus === "completed" ||
      rawStatus === "cancelled"
        ? rawStatus
        : "all";

    const pageParam = parseInt(searchParams.get("page") ?? "1", 10);
    const limitParam = parseInt(searchParams.get("limit") ?? "10", 10);

    const page = Number.isInteger(pageParam) && pageParam > 0 ? pageParam : 1;
    const parsedLimit = Number.isInteger(limitParam) && limitParam > 0 ? limitParam : 10;
    const limit = Math.min(parsedLimit, 50);
    const skip = (page - 1) * limit;

    const query = status === "all" ? {} : { status };

    const [
      itemsDocs,
      totalFiltered,
      allCount,
      pendingCount,
      confirmedCount,
      completedCount,
      cancelledCount,
    ] = await Promise.all([
      Appointment.find(query)
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(limit)
        .populate({ path: "doctorId", select: "name specialty slug" })
        .lean<PopulatedAppointment[]>(),
      Appointment.countDocuments(query),
      Appointment.countDocuments({}),
      Appointment.countDocuments({ status: "pending" }),
      Appointment.countDocuments({ status: "confirmed" }),
      Appointment.countDocuments({ status: "completed" }),
      Appointment.countDocuments({ status: "cancelled" }),
    ]);

    const totalPages = Math.max(1, Math.ceil(totalFiltered / limit));

    const items: AdminAppointmentItem[] = itemsDocs.map((doc) => {
      const doctorInfo = extractDoctorInfo(doc.doctorId);
      return {
        id: doc._id.toString(),
        patientName: doc.patientName,
        patientPhone: doc.patientPhone,
        doctorName: doctorInfo.name,
        doctorSpecialty: doctorInfo.specialty,
        doctorSlug: doctorInfo.slug,
        jalaliDate: doc.jalaliDate,
        timeSlot: doc.timeSlot,
        serviceType: doc.serviceType,
        trackingCode: doc.trackingCode,
        fee: doc.fee ?? 0,
        paymentStatus: doc.paymentStatus,
        status: doc.status,
        createdAt: doc.createdAt
          ? new Date(doc.createdAt).toISOString()
          : new Date().toISOString(),
      };
    });

    const responsePayload: ApiResponse<AdminAppointmentsData> = {
      success: true,
      data: {
        items,
        counts: {
          all: allCount,
          pending: pendingCount,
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
      },
      message: "لیست نوبت‌ها با موفقیت دریافت شد.",
    };

    return NextResponse.json(responsePayload);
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

    return NextResponse.json(
      {
        success: false,
        data: null,
        message: "خطایی در دریافت لیست نوبت‌ها رخ داد.",
      },
      { status: 500 }
    );
  }
};

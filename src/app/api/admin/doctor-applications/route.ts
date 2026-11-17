import { NextResponse } from "next/server";
import { auth } from "@/auth";
import { connectToDatabase } from "@/lib/db";
import { checkRateLimit } from "@/lib/rate-limit";
import { DoctorApplication } from "@/models/DoctorApplication";
import type {
  AdminDoctorApplicationsData,
  AdminDoctorApplicationsFilterStatus,
  AdminDoctorApplicationItem,
  ApiResponse,
  IDoctorApplication,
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
    const rateLimit = checkRateLimit(`admin-applications-${clientIp}`, {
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
    const status: AdminDoctorApplicationsFilterStatus =
      rawStatus === "pending" || rawStatus === "approved" || rawStatus === "rejected"
        ? rawStatus
        : "all";

    const pageParam = parseInt(searchParams.get("page") ?? "1", 10);
    const limitParam = parseInt(searchParams.get("limit") ?? "10", 10);

    const page = Number.isInteger(pageParam) && pageParam > 0 ? pageParam : 1;
    const parsedLimit = Number.isInteger(limitParam) && limitParam > 0 ? limitParam : 10;
    const limit = Math.min(parsedLimit, 50);
    const skip = (page - 1) * limit;

    const query = status === "all" ? {} : { status };

    const [itemsDocs, allCount, pendingCount, approvedCount, rejectedCount] =
      await Promise.all([
        DoctorApplication.find(query)
          .sort({ createdAt: -1 })
          .skip(skip)
          .limit(limit)
          .lean<IDoctorApplication[]>(),
        DoctorApplication.countDocuments({}),
        DoctorApplication.countDocuments({ status: "pending" }),
        DoctorApplication.countDocuments({ status: "approved" }),
        DoctorApplication.countDocuments({ status: "rejected" }),
      ]);

    const totalFiltered =
      status === "all"
        ? allCount
        : status === "pending"
        ? pendingCount
        : status === "approved"
        ? approvedCount
        : rejectedCount;

    const totalPages = Math.ceil(totalFiltered / limit) || 1;

    const items: AdminDoctorApplicationItem[] = itemsDocs.map((doc) => ({
      id: doc._id.toString(),
      userId: doc.userId.toString(),
      fullName: doc.fullName,
      medicalCouncilCode: doc.medicalCouncilCode,
      specialty: doc.specialty,
      specialtySlug: doc.specialtySlug,
      phone: doc.phone,
      address: doc.address,
      visitFee: doc.visitFee,
      bioSummary: doc.bioSummary,
      status: doc.status,
      rejectionReason: doc.rejectionReason,
      createdAt: doc.createdAt
        ? new Date(doc.createdAt).toISOString()
        : new Date().toISOString(),
    }));

    const responseData: AdminDoctorApplicationsData = {
      items,
      counts: {
        all: allCount,
        pending: pendingCount,
        approved: approvedCount,
        rejected: rejectedCount,
      },
      pagination: {
        page,
        limit,
        totalItems: totalFiltered,
        totalPages,
      },
    };

    const response: ApiResponse<AdminDoctorApplicationsData> = {
      success: true,
      data: responseData,
      message: "درخواست‌ها با موفقیت دریافت شدند.",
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

    console.error("Error fetching doctor applications in API route:", error);

    const errorResponse: ApiResponse<null> = {
      success: false,
      data: null,
      message: "خطایی در دریافت اطلاعات رخ داد.",
    };

    return NextResponse.json(errorResponse, { status: 500 });
  }
};

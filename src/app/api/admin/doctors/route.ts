import { NextResponse } from "next/server";
import { auth } from "@/auth";
import { connectToDatabase } from "@/lib/db";
import { checkRateLimit } from "@/lib/rate-limit";
import { Doctor } from "@/models/Doctor";
import type {
  AdminDoctorItem,
  AdminDoctorsData,
  AdminDoctorsFilterStatus,
  ApiResponse,
  IDoctor,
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
    const rateLimit = checkRateLimit(`admin-doctors-${clientIp}`, {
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
    const status: AdminDoctorsFilterStatus =
      rawStatus === "verified" || rawStatus === "unverified"
        ? rawStatus
        : "all";

    const pageParam = parseInt(searchParams.get("page") ?? "1", 10);
    const limitParam = parseInt(searchParams.get("limit") ?? "10", 10);

    const page = Number.isInteger(pageParam) && pageParam > 0 ? pageParam : 1;
    const parsedLimit = Number.isInteger(limitParam) && limitParam > 0 ? limitParam : 10;
    const limit = Math.min(parsedLimit, 50);
    const skip = (page - 1) * limit;

    const query =
      status === "all"
        ? {}
        : status === "verified"
        ? { isVerified: true }
        : { isVerified: false };

    const [itemsDocs, totalFiltered, allCount, verifiedCount, unverifiedCount] =
      await Promise.all([
        Doctor.find(query)
          .sort({ createdAt: -1 })
          .skip(skip)
          .limit(limit)
          .lean<IDoctor[]>(),
        Doctor.countDocuments(query),
        Doctor.countDocuments({}),
        Doctor.countDocuments({ isVerified: true }),
        Doctor.countDocuments({ isVerified: false }),
      ]);

    const totalPages = Math.max(1, Math.ceil(totalFiltered / limit));

    const items: AdminDoctorItem[] = itemsDocs.map((doc) => ({
      id: (doc as unknown as { _id: { toString: () => string } })._id.toString(),
      userId: doc.userId?.toString(),
      name: doc.name,
      specialty: doc.specialty,
      specialtySlug: doc.specialtySlug,
      medicalCouncilCode: doc.medicalCouncilCode,
      phone: doc.phone,
      location: doc.location,
      address: doc.address,
      visitFee: doc.visitFee ?? 0,
      rating: doc.rating ?? "۵.۰",
      ratingValue: doc.ratingValue ?? 5.0,
      reviewCount: doc.reviewCount ?? "۰",
      reviewCountValue: doc.reviewCountValue ?? 0,
      imageUrl: doc.imageUrl,
      slug: doc.slug,
      isVerified: Boolean(doc.isVerified),
      createdAt: doc.createdAt ? new Date(doc.createdAt).toISOString() : undefined,
    }));

    const responsePayload: ApiResponse<AdminDoctorsData> = {
      success: true,
      data: {
        items,
        counts: {
          all: allCount,
          verified: verifiedCount,
          unverified: unverifiedCount,
        },
        pagination: {
          page,
          limit,
          totalItems: totalFiltered,
          totalPages,
        },
      },
      message: "لیست پزشکان با موفقیت دریافت شد.",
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
        message: "خطایی در دریافت لیست پزشکان رخ داد.",
      },
      { status: 500 }
    );
  }
};

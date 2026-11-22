import { NextResponse } from "next/server";
import { auth } from "@/auth";
import { connectToDatabase } from "@/lib/db";
import { checkRateLimit } from "@/lib/rate-limit";
import { User } from "@/models/User";
import type {
  AdminUserData,
  AdminUsersFilterRole,
  AdminUserItem,
  ApiResponse,
  IUser,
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
    const rateLimit = checkRateLimit(`admin-users-${clientIp}`, {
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
    const rawRole = searchParams.get("role");
    const role: AdminUsersFilterRole =
      rawRole === "user" || rawRole === "doctor" || rawRole === "admin"
        ? rawRole
        : "all";

    const pageParam = parseInt(searchParams.get("page") ?? "1", 10);
    const limitParam = parseInt(searchParams.get("limit") ?? "10", 10);

    const page = Number.isInteger(pageParam) && pageParam > 0 ? pageParam : 1;
    const parsedLimit = Number.isInteger(limitParam) && limitParam > 0 ? limitParam : 10;
    const limit = Math.min(parsedLimit, 50);
    const skip = (page - 1) * limit;

    const roleQuery = role === "all" ? {} : { role };

    const searchParam = searchParams.get("search")?.trim() || searchParams.get("q")?.trim() || "";
    const searchQuery = searchParam
      ? {
          $or: [
            { name: { $regex: searchParam, $options: "i" } },
            { lastName: { $regex: searchParam, $options: "i" } },
            { phone: { $regex: searchParam, $options: "i" } },
            { email: { $regex: searchParam, $options: "i" } },
          ],
        }
      : {};

    const query =
      searchParam
        ? role === "all"
          ? searchQuery
          : { $and: [roleQuery, searchQuery] }
        : roleQuery;

    const [itemsDocs, totalFiltered, allCount, userCount, doctorCount, adminCount] =
      await Promise.all([
        User.find(query)
          .sort({ createdAt: -1 })
          .skip(skip)
          .limit(limit)
          .lean<IUser[]>(),
        User.countDocuments(query),
        User.countDocuments({}),
        User.countDocuments({ role: "user" }),
        User.countDocuments({ role: "doctor" }),
        User.countDocuments({ role: "admin" }),
      ]);

    const totalPages = Math.max(1, Math.ceil(totalFiltered / limit));

    const items: AdminUserItem[] = itemsDocs.map((doc) => ({
      id: (doc as unknown as { _id: { toString: () => string } })._id.toString(),
      name: doc.name,
      lastName: doc.lastName,
      phone: doc.phone,
      email: doc.email,
      role: doc.role,
      createdAt: doc.createdAt ? new Date(doc.createdAt).toISOString() : undefined,
    }));

    const responsePayload: ApiResponse<AdminUserData> = {
      success: true,
      data: {
        items,
        counts: {
          all: allCount,
          user: userCount,
          doctor: doctorCount,
          admin: adminCount,
        },
        pagination: {
          page,
          limit,
          totalItems: totalFiltered,
          totalPages,
        },
      },
      message: "لیست کاربران با موفقیت دریافت شد.",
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
        message: "خطایی در دریافت لیست کاربران رخ داد.",
      },
      { status: 500 }
    );
  }
};

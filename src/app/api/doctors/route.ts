import { NextResponse } from "next/server";
import { connectToDatabase } from "@/lib/db";
import { Doctor } from "@/models";
import type { DoctorListingItem, DoctorsApiResponse } from "@/types";

export const GET = async (request: Request) => {
  try {
    await connectToDatabase();

    const { searchParams } = new URL(request.url);
    const query = (searchParams.get("q") ?? "").trim();
    const specialty = (searchParams.get("specialty") ?? "").trim();
    const sort = (searchParams.get("sort") ?? "most-visited").trim();
    const pageParam = parseInt(searchParams.get("page") ?? "1", 10);
    const limitParam = parseInt(searchParams.get("limit") ?? "6", 10);

    const page = Number.isInteger(pageParam) && pageParam > 0 ? pageParam : 1;
    const limit = Number.isInteger(limitParam) && limitParam > 0 ? limitParam : 6;

    const filter: Record<string, unknown> = {};

    if (specialty && specialty !== "all") {
      filter.specialtySlug = specialty;
    }

    if (query) {
      filter.$or = [
        { name: { $regex: query, $options: "i" } },
        { specialty: { $regex: query, $options: "i" } },
        { location: { $regex: query, $options: "i" } },
      ];
    }

    const sortOptions: Record<string, 1 | -1> =
      sort === "highest-rated"
        ? { ratingValue: -1, reviewCountValue: -1 }
        : sort === "most-reviews"
          ? { reviewCountValue: -1, ratingValue: -1 }
          : sort === "earliest"
            ? { createdAt: -1 }
            : { reviewCountValue: -1, ratingValue: -1 };

    const total = await Doctor.countDocuments(filter);
    const totalPages = Math.ceil(total / limit) || 1;
    const skip = (page - 1) * limit;

    const doctors = await Doctor.find(filter)
      .sort(sortOptions)
      .skip(skip)
      .limit(limit)
      .select(
        "name specialty specialtySlug rating reviewCount location firstAvailableDate imageUrl slug"
      )
      .lean<DoctorListingItem[]>();

    const response: DoctorsApiResponse = {
      success: true,
      data: doctors,
      total,
      page,
      totalPages,
      limit,
    };

    return NextResponse.json(response);
  } catch {
    return NextResponse.json(
      { success: false, data: [], total: 0, page: 1, totalPages: 1, limit: 6 },
      { status: 500 }
    );
  }
};

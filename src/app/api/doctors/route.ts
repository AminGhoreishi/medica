import { NextResponse } from "next/server";
import { connectToDatabase } from "@/lib/db";
import { Doctor } from "@/models";
import { buildPersianRegexPattern, CITY_SLUG_MAP } from "@/utils";
import type { DoctorListingItem, DoctorsApiResponse } from "@/types";

export const GET = async (request: Request) => {
  try {
    await connectToDatabase();

    const { searchParams } = new URL(request.url);
    const query = (searchParams.get("q") ?? "").trim();
    const specialty = (searchParams.get("specialty") ?? "").trim();
    const city = (searchParams.get("city") ?? "").trim();
    const sort = (searchParams.get("sort") ?? "most-visited").trim();
    const pageParam = parseInt(searchParams.get("page") ?? "1", 10);
    const limitParam = parseInt(searchParams.get("limit") ?? "6", 10);

    const page = Number.isInteger(pageParam) && pageParam > 0 ? pageParam : 1;
    const limit = Number.isInteger(limitParam) && limitParam > 0 ? limitParam : 6;

    const andConditions: Record<string, unknown>[] = [];

    if (specialty && specialty !== "all") {
      andConditions.push({ specialtySlug: specialty });
    }

    if (city && city !== "all") {
      const cityName = CITY_SLUG_MAP[city.toLowerCase()] ?? city;
      const cityPattern = buildPersianRegexPattern(cityName);
      andConditions.push({
        location: { $regex: cityPattern, $options: "i" },
      });
    }

    if (query) {
      const tokens = query.split(/\s+/).filter(Boolean);
      tokens.forEach((token) => {
        const pattern = buildPersianRegexPattern(token);
        const regex = { $regex: pattern, $options: "i" };
        andConditions.push({
          $or: [
            { name: regex },
            { specialty: regex },
            { location: regex },
            { slug: regex },
          ],
        });
      });
    }

    const filter: Record<string, unknown> =
      andConditions.length > 0 ? { $and: andConditions } : {};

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

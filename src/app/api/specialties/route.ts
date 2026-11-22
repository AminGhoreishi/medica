import { NextResponse } from "next/server";
import { connectToDatabase } from "@/lib/db";
import { Specialty } from "@/models/Specialty";
import { toPersianDigits } from "@/utils";
import type { MedicalSpecialtyItem, ISpecialty, ApiResponse } from "@/types";

export const GET = async (request: Request) => {
  try {
    await connectToDatabase();

    const { searchParams } = new URL(request.url);
    const q = (searchParams.get("q") ?? "").trim();
    const category = (searchParams.get("category") ?? "all").trim();
    const letter = (searchParams.get("letter") ?? "همه").trim();

    const filter: Record<string, unknown> = { isActive: true };

    if (category && category !== "all") {
      filter.category = category;
    }

    if (letter && letter !== "همه") {
      filter.letter = letter;
    }

    if (q) {
      const regex = new RegExp(q, "i");
      filter.$or = [
        { title: regex },
        { description: regex },
        { subspecialties: regex },
      ];
    }

    const docs = await Specialty.find(filter)
      .sort({ order: 1, createdAt: 1 })
      .lean<ISpecialty[]>();

    const items: MedicalSpecialtyItem[] = docs.map((doc) => ({
      id: String(doc._id || doc.slug),
      title: doc.title,
      slug: doc.slug,
      category: doc.category,
      subspecialties: doc.subspecialties || [],
      doctorCount:
        typeof doc.doctorCount === "number" && doc.doctorCount > 0
          ? `+${toPersianDigits(doc.doctorCount)} پزشک`
          : "+۰ پزشک",
      isPopular: Boolean(doc.isPopular),
      letter: doc.letter,
      description: doc.description || "",
      bgColorClass: doc.bgColorClass || "bg-cyan-50",
      textColorClass: doc.textColorClass || "text-[#0096a6]",
      borderColorClass: doc.borderColorClass || "hover:border-[#0096a6]",
      iconName: doc.iconName || "cardiology",
    }));

    const response: ApiResponse<MedicalSpecialtyItem[]> = {
      success: true,
      data: items,
    };

    return NextResponse.json(response);
  } catch (error) {
    const response: ApiResponse<MedicalSpecialtyItem[]> = {
      success: false,
      data: [],
      message: (error as Error).message || "خطا در دریافت تخصص‌ها",
    };
    return NextResponse.json(response, { status: 500 });
  }
};

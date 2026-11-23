import { cache } from "react";
import { connectToDatabase } from "@/lib/db";
import { Specialty } from "@/models/Specialty";
import { toPersianDigits } from "@/utils";
import { SPECIALTIES_LIST } from "../constants/specialties.constants";
import type {
  MedicalSpecialtyItem,
  ISpecialty,
  SpecialtiesPageSearchParams,
} from "@/types";

export const getSpecialties = cache(
  async (
    filters?: SpecialtiesPageSearchParams
  ): Promise<readonly MedicalSpecialtyItem[]> => {
    try {
      await connectToDatabase();

      const queryFilter: Record<string, unknown> = { isActive: true };

      if (filters?.category && filters.category !== "all") {
        queryFilter.category = filters.category;
      }

      if (filters?.letter && filters.letter !== "همه") {
        queryFilter.letter = filters.letter;
      }

      if (filters?.q && filters.q.trim()) {
        const regex = new RegExp(filters.q.trim(), "i");
        queryFilter.$or = [
          { title: regex },
          { description: regex },
          { subspecialties: regex },
        ];
      }

      const specialtyDocs = await Specialty.find(queryFilter)
        .sort({ order: 1, createdAt: 1 })
        .lean<ISpecialty[]>();

      if (!specialtyDocs || specialtyDocs.length === 0) {
        return filters?.q || filters?.category || filters?.letter
          ? []
          : SPECIALTIES_LIST;
      }

      return specialtyDocs.map((doc) => ({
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
    } catch {
      return filters?.q || filters?.category || filters?.letter
        ? []
        : SPECIALTIES_LIST;
    }

    return specialtyDocs.map((doc) => ({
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
  } catch {
    return SPECIALTIES_LIST;
  }
});

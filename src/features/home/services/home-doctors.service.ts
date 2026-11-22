import { cache } from "react";
import { connection } from "next/server";
import { connectToDatabase } from "@/lib/db";
import { Doctor } from "@/models/Doctor";
import { toPersianDigits } from "@/utils";
import type { IDoctor, PopularDoctorItem, PopularDoctorService } from "@/types";

const resolveBaseFee = (visitFee?: number): number => {
  if (!visitFee || visitFee <= 0) {
    return 500000;
  }
  return visitFee < 1000 ? visitFee * 1000 : visitFee;
};

const formatPrice = (val: number): string => {
  return `${toPersianDigits(Math.round(val).toLocaleString("en-US"))} تومان`;
};

const getServicesForDoctor = (
  specialtySlug: string,
  visitFee?: number
): readonly PopularDoctorService[] => {
  const baseFee = resolveBaseFee(visitFee);

  switch (specialtySlug) {
    case "cardiology":
      return [
        { id: "svc-1", title: "ویزیت تخصصی قلب", price: formatPrice(baseFee) },
        { id: "svc-2", title: "نوار قلب (ECG)", price: formatPrice(baseFee * 0.7) },
        { id: "svc-3", title: "اکوکاردیوگرافی", price: formatPrice(baseFee * 1.3) },
      ];
    case "dermatology":
      return [
        { id: "svc-1", title: "ویزیت پوست و مو", price: formatPrice(baseFee) },
        { id: "svc-2", title: "مشاوره زیبایی", price: formatPrice(baseFee * 0.9) },
        { id: "svc-3", title: "لیزر و مراقبت پوستی", price: formatPrice(baseFee * 1.3) },
      ];
    case "pediatrics":
      return [
        { id: "svc-1", title: "ویزیت کودکان", price: formatPrice(baseFee) },
        { id: "svc-2", title: "پایش رشد و تکامل", price: formatPrice(baseFee * 0.8) },
        { id: "svc-3", title: "مشاوره تغذیه کودک", price: formatPrice(baseFee * 0.9) },
      ];
    case "internal":
      return [
        { id: "svc-1", title: "ویزیت بیماری‌های داخلی", price: formatPrice(baseFee) },
        { id: "svc-2", title: "چکاپ کامل سلامت", price: formatPrice(baseFee * 1.2) },
        { id: "svc-3", title: "کنترل دیابت و فشار", price: formatPrice(baseFee * 0.8) },
      ];
    case "neurology":
      return [
        { id: "svc-1", title: "ویزیت مغز و اعصاب", price: formatPrice(baseFee) },
        { id: "svc-2", title: "نوار مغز (EEG)", price: formatPrice(baseFee * 1.2) },
        { id: "svc-3", title: "مشاوره تخصصی سردرد", price: formatPrice(baseFee * 0.95) },
      ];
    default:
      return [
        { id: "svc-1", title: "روانشناسی", price: formatPrice(baseFee) },
        { id: "svc-2", title: "کودک", price: formatPrice(baseFee * 0.8) },
        { id: "svc-3", title: "داخلی", price: formatPrice(baseFee) },
      ];
  }
};

export const getPopularDoctors = cache(async (): Promise<readonly PopularDoctorItem[]> => {
  try {
    await connection();
    await connectToDatabase();

    const docs = await Doctor.find({})
      .sort({ ratingValue: -1, reviewCountValue: -1 })
      .limit(8)
      .lean<(IDoctor & { _id: { toString: () => string } })[]>();

    if (!docs || docs.length === 0) {
      return [];
    }

    return docs.map((doc) => {
      const satisfaction = doc.ratingValue ? Math.min(100, Math.round(doc.ratingValue * 20)) : 98;
      const reviewCount = doc.reviewCount || "۱۲۴";

      return {
        id: doc._id.toString(),
        name: doc.name,
        specialty: doc.specialty,
        medicalCouncilCode: doc.medicalCouncilCode || "12345",
        rating: toPersianDigits(doc.rating || "۵.۰"),
        reviewCount: toPersianDigits(reviewCount),
        location: doc.location,
        imageUrl: doc.imageUrl || "/images/doctor-mahdavi-hd.jpg",
        href: `/doctor/${doc.slug}`,
        isVerified: doc.isVerified ?? true,
        experience: "بیش از ۱۰ سال سابقه",
        satisfactionText: `٪${toPersianDigits(satisfaction.toString())} رضایت بیماران (${toPersianDigits(reviewCount)} نظر)`,
        appointmentsText: "تعداد نوبت‌های موفق",
        services: getServicesForDoctor(doc.specialtySlug, doc.visitFee),
      };
    });
  } catch {
    return [];
  }
});

import { toPersianDigits } from "@/utils";
import type { DoctorServiceItem, DoctorHighlightItem } from "@/types";

const resolveBaseFee = (visitFee?: number): number => {
  if (!visitFee || visitFee <= 0) {
    return 500000;
  }
  return visitFee < 1000 ? visitFee * 1000 : visitFee;
};

const formatPrice = (val: number): string => {
  return `${toPersianDigits(Math.round(val).toLocaleString("en-US"))} تومان`;
};

export const getDoctorServices = (
  specialtySlug: string,
  visitFee?: number
): readonly DoctorServiceItem[] => {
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
        { id: "svc-1", title: "ویزیت تخصصی", price: formatPrice(baseFee) },
        { id: "svc-2", title: "مشاوره آنلاین", price: formatPrice(baseFee * 0.8) },
        { id: "svc-3", title: "پیگیری درمان", price: formatPrice(baseFee * 0.6) },
      ];
  }
};

export const getDoctorHighlights = (
  ratingValue?: number,
  reviewCountValue?: number
): readonly DoctorHighlightItem[] => {
  const satisfaction = ratingValue ? Math.min(100, Math.round(ratingValue * 20)) : 98;
  const reviewsCount = reviewCountValue || 0;

  return [
    {
      id: "experience",
      label: "بیش از ۱۰ سال سابقه",
      iconType: "clock",
    },
    {
      id: "specialist",
      label: "متخصص آنلاین",
      iconType: "specialist",
    },
    {
      id: "satisfaction",
      label: `٪${toPersianDigits(satisfaction.toString())} رضایت بیماران (${toPersianDigits(reviewsCount.toString())} نظر)`,
      iconType: "satisfaction",
    },
    {
      id: "appointments",
      label: "تعداد نوبت‌های موفق",
      iconType: "appointments",
    },
  ];
};

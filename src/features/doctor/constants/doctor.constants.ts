import type { DoctorProfileData } from "@/types";

export const DEFAULT_DOCTOR_DATA: DoctorProfileData = {
  name: "دکتر پرویز مهدوی",
  specialty: "روانپزشک، متخصص اعصاب و روان",
  medicalCouncilCode: "۱۲۳۴۵",
  imageUrl: "/images/doctor-mahdavi.png",
  isVerified: true,
  highlights: [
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
      label: "٪۹۸ رضایت بیماران (۱۲۴ نظر)",
      iconType: "satisfaction",
    },
    {
      id: "appointments",
      label: "تعداد نوبت‌های موفق",
      iconType: "appointments",
    },
  ],
  services: [
    {
      id: "psychology",
      title: "روانشناسی",
      price: "۵۰۰,۰۰۰ تومان",
    },
    {
      id: "child",
      title: "کودک",
      price: "۲۰۰,۰۰۰ تومان",
    },
    {
      id: "internal",
      title: "داخلی",
      price: "۴۰۰,۰۰۰ تومان",
    },
  ],
  bookingHref: "#booking",
};


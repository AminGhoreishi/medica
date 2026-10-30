import type {
  DoctorDetailData,
  DoctorProfileData,
  DoctorWorkingDayItem,
  SimilarDoctorItem,
} from "@/types";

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
      iconType: "psychology",
    },
    {
      id: "child",
      title: "کودک",
      price: "۴۰۰,۰۰۰ تومان",
      iconType: "child",
    },
    {
      id: "internal",
      title: "داخلی",
      price: "۵۰۰,۰۰۰ تومان",
      iconType: "internal",
    },
  ],
  bookingHref: "#booking",
};

export const DEFAULT_WORKING_DAYS: readonly DoctorWorkingDayItem[] = [
  {
    id: "saturday",
    day: "شنبه",
    hours: "۸:۰۰ - ۲۰:۰۰",
    status: "active",
  },
  {
    id: "sunday",
    day: "یکشنبه",
    hours: "۸:۰۰ - ۲۰:۰۰",
    status: "active",
  },
  {
    id: "monday",
    day: "دوشنبه",
    hours: "۸:۰۰ - ۲۰:۰۰",
    status: "active",
  },
  {
    id: "tuesday",
    day: "سه‌شنبه",
    hours: "۸:۰۰ - ۲۰:۰۰",
    status: "active",
  },
  {
    id: "wednesday",
    day: "چهارشنبه",
    hours: "۸:۰۰ - ۲۰:۰۰",
    status: "active",
  },
  {
    id: "thursday",
    day: "پنجشنبه",
    status: "holiday",
  },
  {
    id: "friday",
    day: "جمعه",
    status: "holiday",
  },
];

export const DEFAULT_SIMILAR_DOCTORS: readonly SimilarDoctorItem[] = [
  {
    id: "narges-mohammadi",
    name: "دکتر نرگس محمدی",
    specialty: "روانشناس",
    rating: 4.6,
    reviewsCount: 87,
    imageUrl: "/images/doctor-mohammadi.jpg",
    href: "/doctor/narges-mohammadi",
  },
  {
    id: "ali-rezaei",
    name: "دکتر علی رضایی",
    specialty: "مغز و اعصاب",
    rating: 4.7,
    reviewsCount: 98,
    imageUrl: "/images/doctor-rezaei.jpg",
    href: "/doctor/ali-rezaei",
  },
  {
    id: "samira-ahmadi",
    name: "دکتر سمیرا احمدی",
    specialty: "روانشناس",
    rating: 4.8,
    reviewsCount: 120,
    imageUrl: "/images/doctor-ahmadi.jpg",
    href: "/doctor/samira-ahmadi",
  },
];

export const DEFAULT_DOCTOR_DETAIL: DoctorDetailData = {
  ...DEFAULT_DOCTOR_DATA,
  slug: "dr-parviz-mahdavi",
  specialty: "روانشناس، مغز و اعصاب",
  ratingInfo: {
    rating: 4.9,
    maxRating: 5,
    reviewsCount: 125,
  },
  breadcrumbItems: [
    { label: "خانه", href: "/" },
    { label: "پزشکان", href: "/doctors" },
    { label: "دکتر پرویز مهدوی" },
  ],
  bioSummary:
    "دکتر پرویز مهدوی با بیش از ۱۵ سال سابقه فعالیت در حوزه روانشناسی و مغز و اعصاب، به درمان اختلالات اضطرابی، افسردگی، مشکلات تمرکز و یادگیری و همچنین مشاوره فردی و خانوادگی می‌پردازد. رویکرد درمانی ایشان بر اساس شواهد علمی و با تکیه بر رفتاردرمانی شناختی می‌باشد.",
  bioFull:
    "ایشان دوره‌های تکمیلی روان‌درمانی و علوم اعصاب بالینی را در مراکز معتبر علمی گذرانده و عضو انجمن‌های تخصصی روانشناسی می‌باشند. همچنین با ارائه راهکارهای نوین در حوزه ارتقای سلامت روان، همواره در جهت ارائه بالاترین سطح خدمات درمانی گام برمی‌دارند.",
  workingDays: DEFAULT_WORKING_DAYS,
  similarDoctors: DEFAULT_SIMILAR_DOCTORS,
};

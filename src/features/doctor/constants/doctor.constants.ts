import type {
  DoctorBookingDayItem,
  DoctorBookingLegendItem,
  DoctorBookingTimeSlot,
  DoctorDetailData,
  DoctorGalleryImageItem,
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

export const DEFAULT_BOOKING_WEEKDAYS: readonly string[] = [
  "شنبه",
  "یکشنبه",
  "دوشنبه",
  "سه‌شنبه",
  "چهارشنبه",
  "پنجشنبه",
  "جمعه",
];

export const DEFAULT_BOOKING_LEGEND_ITEMS: readonly DoctorBookingLegendItem[] = [
  { id: "available", label: "روز دارای نوبت", colorClass: "bg-emerald-500" },
  { id: "full", label: "روز پر شده", colorClass: "bg-rose-500" },
  { id: "selected", label: "روز انتخاب شده", colorClass: "bg-blue-600" },
  { id: "holiday", label: "تعطیل", colorClass: "bg-rose-300" },
];

export const DEFAULT_BOOKING_SLOTS: readonly DoctorBookingTimeSlot[] = [
  { id: "slot-1", time: "۱۰:۰۰", isAvailable: true },
  { id: "slot-2", time: "۱۰:۳۰", isAvailable: true },
  { id: "slot-3", time: "۱۱:۰۰", isAvailable: true },
  { id: "slot-4", time: "۱۱:۳۰", isAvailable: true },
  { id: "slot-5", time: "۱۴:۰۰", isAvailable: true },
  { id: "slot-6", time: "۱۶:۳۰", isAvailable: true },
  { id: "slot-7", time: "۱۷:۳۰", isAvailable: true },
];

export const DEFAULT_BOOKING_DAYS: readonly DoctorBookingDayItem[] = [
  { date: "1404-08-01", dayNumber: 1, persianDayNumber: "۱", status: "holiday" },
  { date: "1404-08-02", dayNumber: 2, persianDayNumber: "۲", status: "holiday" },
  { date: "1404-08-03", dayNumber: 3, persianDayNumber: "۳", status: "available" },
  { date: "1404-08-04", dayNumber: 4, persianDayNumber: "۴", status: "available" },
  { date: "1404-08-05", dayNumber: 5, persianDayNumber: "۵", status: "available" },
  { date: "1404-08-06", dayNumber: 6, persianDayNumber: "۶", status: "available" },
  { date: "1404-08-07", dayNumber: 7, persianDayNumber: "۷", status: "available" },
  { date: "1404-08-08", dayNumber: 8, persianDayNumber: "۸", status: "holiday" },
  { date: "1404-08-09", dayNumber: 9, persianDayNumber: "۹", status: "holiday" },
  { date: "1404-08-10", dayNumber: 10, persianDayNumber: "۱۰", status: "holiday" },
  { date: "1404-08-11", dayNumber: 11, persianDayNumber: "۱۱", status: "available" },
  { date: "1404-08-12", dayNumber: 12, persianDayNumber: "۱۲", status: "available" },
  { date: "1404-08-13", dayNumber: 13, persianDayNumber: "۱۳", status: "available" },
  { date: "1404-08-14", dayNumber: 14, persianDayNumber: "۱۴", status: "available" },
  { date: "1404-08-15", dayNumber: 15, persianDayNumber: "۱۵", status: "available" },
  { date: "1404-08-16", dayNumber: 16, persianDayNumber: "۱۶", status: "full" },
  { date: "1404-08-17", dayNumber: 17, persianDayNumber: "۱۷", status: "full" },
  { date: "1404-08-18", dayNumber: 18, persianDayNumber: "۱۸", status: "available" },
  { date: "1404-08-19", dayNumber: 19, persianDayNumber: "۱۹", status: "available" },
  { date: "1404-08-20", dayNumber: 20, persianDayNumber: "۲۰", status: "available" },
  { date: "1404-08-21", dayNumber: 21, persianDayNumber: "۲۱", status: "holiday" },
  { date: "1404-08-22", dayNumber: 22, persianDayNumber: "۲۲", status: "holiday" },
  { date: "1404-08-23", dayNumber: 23, persianDayNumber: "۲۳", status: "available" },
  { date: "1404-08-24", dayNumber: 24, persianDayNumber: "۲۴", status: "available" },
  { date: "1404-08-25", dayNumber: 25, persianDayNumber: "۲۵", status: "available" },
  { date: "1404-08-26", dayNumber: 26, persianDayNumber: "۲۶", status: "available" },
  { date: "1404-08-27", dayNumber: 27, persianDayNumber: "۲۷", status: "available" },
  { date: "1404-08-28", dayNumber: 28, persianDayNumber: "۲۸", status: "holiday" },
  { date: "1404-08-29", dayNumber: 29, persianDayNumber: "۲۹", status: "available" },
  { date: "1404-08-30", dayNumber: 30, persianDayNumber: "۳۰", status: "available" },
];

export const DEFAULT_BOOKING_SLOTS_MAP: Record<
  string,
  readonly DoctorBookingTimeSlot[]
> = {
  "1404-08-15": DEFAULT_BOOKING_SLOTS,
  "1404-08-14": DEFAULT_BOOKING_SLOTS.slice(0, 5),
  "1404-08-13": DEFAULT_BOOKING_SLOTS.slice(2, 6),
  "1404-08-12": DEFAULT_BOOKING_SLOTS.slice(1, 4),
};

export const DEFAULT_GALLERY_IMAGES: readonly DoctorGalleryImageItem[] = [
  {
    id: "gallery-1",
    url: "/images/blog-stress-relief.jpg",
    alt: "سالن انتظار و پذیرش کلینیک",
    title: "سالن انتظار و پذیرش",
  },
  {
    id: "gallery-2",
    url: "/images/blog-blood-pressure.jpg",
    alt: "اتاق ویزیت و مشاوره تخصصی",
    title: "اتاق ویزیت پزشک",
  },
  {
    id: "gallery-3",
    url: "/images/blog-healthy-food.jpg",
    alt: "تخت معاینه و فضای آرامش‌بخش",
    title: "بخش معاینه بالینی",
  },
  {
    id: "gallery-4",
    url: "/images/blog-pregnancy-care.jpg",
    alt: "تجهیزات تخصصی و ارزیابی بالینی",
    title: "تجهیزات تخصصی",
  },
  {
    id: "gallery-5",
    url: "/images/booking-steps-doctor.jpg",
    alt: "فضای مشاوره فردی و زوج‌درمانی",
    title: "اتاق مشاوره فردی",
  },
  {
    id: "gallery-6",
    url: "/images/doctor-hero.jpg",
    alt: "بخش ارزیابی روان‌شناختی",
    title: "بخش ارزیابی روان‌شناختی",
  },
  {
    id: "gallery-7",
    url: "/images/doctor-rezaei.jpg",
    alt: "سالن سمینار و کارگاه‌های آموزشی",
    title: "سالن کارگاه‌های آموزشی",
  },
  {
    id: "gallery-8",
    url: "/images/doctor-mohammadi.jpg",
    alt: "لابی و راهروی اختصاصی کلینیک",
    title: "لابی کلینیک",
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
  galleryImages: DEFAULT_GALLERY_IMAGES,
};

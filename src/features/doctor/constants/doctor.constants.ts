import type {
  DoctorDetailData,
  DoctorProfileData,
  DoctorWorkingDayItem,
  SimilarDoctorItem,
  DoctorBookingDayItem,
  DoctorBookingTimeSlot,
  DoctorBookingLegendItem,
  DoctorBookingMonthData,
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
  {
    id: "available",
    label: "روز دارای نوبت",
    colorClass: "bg-emerald-500",
  },
  {
    id: "full",
    label: "روز پر شده",
    colorClass: "bg-rose-500",
  },
  {
    id: "selected",
    label: "روز انتخاب شده",
    colorClass: "bg-blue-600",
  },
  {
    id: "holiday",
    label: "تعطیل",
    colorClass: "bg-rose-400",
  },
];

export const DEFAULT_BOOKING_DAYS: readonly DoctorBookingDayItem[] = [
  { date: "1404-08-01", dayNumber: 1, persianDayNumber: "۱", status: "available" },
  { date: "1404-08-02", dayNumber: 2, persianDayNumber: "۲", status: "available" },
  { date: "1404-08-03", dayNumber: 3, persianDayNumber: "۳", status: "available" },
  { date: "1404-08-04", dayNumber: 4, persianDayNumber: "۴", status: "available" },
  { date: "1404-08-05", dayNumber: 5, persianDayNumber: "۵", status: "available" },
  { date: "1404-08-06", dayNumber: 6, persianDayNumber: "۶", status: "holiday" },
  { date: "1404-08-07", dayNumber: 7, persianDayNumber: "۷", status: "holiday" },
  { date: "1404-08-08", dayNumber: 8, persianDayNumber: "۸", status: "available" },
  { date: "1404-08-09", dayNumber: 9, persianDayNumber: "۹", status: "available" },
  { date: "1404-08-10", dayNumber: 10, persianDayNumber: "۱۰", status: "full" },
  { date: "1404-08-11", dayNumber: 11, persianDayNumber: "۱۱", status: "available" },
  { date: "1404-08-12", dayNumber: 12, persianDayNumber: "۱۲", status: "available" },
  { date: "1404-08-13", dayNumber: 13, persianDayNumber: "۱۳", status: "holiday" },
  { date: "1404-08-14", dayNumber: 14, persianDayNumber: "۱۴", status: "holiday" },
  { date: "1404-08-15", dayNumber: 15, persianDayNumber: "۱۵", status: "available" },
  { date: "1404-08-16", dayNumber: 16, persianDayNumber: "۱۶", status: "available" },
  { date: "1404-08-17", dayNumber: 17, persianDayNumber: "۱۷", status: "available" },
  { date: "1404-08-18", dayNumber: 18, persianDayNumber: "۱۸", status: "available" },
  { date: "1404-08-19", dayNumber: 19, persianDayNumber: "۱۹", status: "available" },
  { date: "1404-08-20", dayNumber: 20, persianDayNumber: "۲۰", status: "holiday" },
  { date: "1404-08-21", dayNumber: 21, persianDayNumber: "۲۱", status: "holiday" },
  { date: "1404-08-22", dayNumber: 22, persianDayNumber: "۲۲", status: "available" },
  { date: "1404-08-23", dayNumber: 23, persianDayNumber: "۲۳", status: "available" },
  { date: "1404-08-24", dayNumber: 24, persianDayNumber: "۲۴", status: "available" },
  { date: "1404-08-25", dayNumber: 25, persianDayNumber: "۲۵", status: "available" },
  { date: "1404-08-26", dayNumber: 26, persianDayNumber: "۲۶", status: "available" },
  { date: "1404-08-27", dayNumber: 27, persianDayNumber: "۲۷", status: "holiday" },
  { date: "1404-08-28", dayNumber: 28, persianDayNumber: "۲۸", status: "holiday" },
  { date: "1404-08-29", dayNumber: 29, persianDayNumber: "۲۹", status: "available" },
  { date: "1404-08-30", dayNumber: 30, persianDayNumber: "۳۰", status: "available" },
];

export const DEFAULT_BOOKING_SLOTS_MAP: Record<string, readonly DoctorBookingTimeSlot[]> = {
  "1404-08-15": [
    { id: "slot-15-1", time: "۱۰:۰۰", isAvailable: true },
    { id: "slot-15-2", time: "۱۰:۳۰", isAvailable: true },
    { id: "slot-15-3", time: "۱۴:۰۰", isAvailable: true },
    { id: "slot-15-4", time: "۱۱:۰۰", isAvailable: true },
    { id: "slot-15-5", time: "۱۱:۳۰", isAvailable: true },
    { id: "slot-15-6", time: "۱۷:۳۰", isAvailable: true },
    { id: "slot-15-7", time: "۱۶:۳۰", isAvailable: true },
  ],
  "1404-08-01": [
    { id: "slot-01-1", time: "۰۹:۰۰", isAvailable: true },
    { id: "slot-01-2", time: "۰۹:۳۰", isAvailable: true },
    { id: "slot-01-3", time: "۱۰:۰۰", isAvailable: true },
    { id: "slot-01-4", time: "۱۱:۰۰", isAvailable: true },
  ],
  "1404-08-02": [
    { id: "slot-02-1", time: "۱۵:۰۰", isAvailable: true },
    { id: "slot-02-2", time: "۱۵:۳۰", isAvailable: true },
    { id: "slot-02-3", time: "۱۶:۰۰", isAvailable: true },
  ],
  "1404-08-08": [
    { id: "slot-08-1", time: "۱۰:۰۰", isAvailable: true },
    { id: "slot-08-2", time: "۱۱:۰۰", isAvailable: true },
    { id: "slot-08-3", time: "۱۶:۰۰", isAvailable: true },
    { id: "slot-08-4", time: "۱۷:۰۰", isAvailable: true },
  ],
  "1404-08-09": [
    { id: "slot-09-1", time: "۰۹:۳۰", isAvailable: true },
    { id: "slot-09-2", time: "۱۰:۰۰", isAvailable: true },
    { id: "slot-09-3", time: "۱۰:۳۰", isAvailable: true },
  ],
  "1404-08-11": [
    { id: "slot-11-1", time: "۱۲:۰۰", isAvailable: true },
    { id: "slot-11-2", time: "۱۲:۳۰", isAvailable: true },
    { id: "slot-11-3", time: "۱۴:۰۰", isAvailable: true },
  ],
  "1404-08-12": [
    { id: "slot-12-1", time: "۱۰:۰۰", isAvailable: true },
    { id: "slot-12-2", time: "۱۱:۰۰", isAvailable: true },
    { id: "slot-12-3", time: "۱۵:۰۰", isAvailable: true },
  ],
  "1404-08-16": [
    { id: "slot-16-1", time: "۰۹:۰۰", isAvailable: true },
    { id: "slot-16-2", time: "۱۰:۳۰", isAvailable: true },
    { id: "slot-16-3", time: "۱۴:۰۰", isAvailable: true },
    { id: "slot-16-4", time: "۱۶:۰۰", isAvailable: true },
  ],
  "1404-08-17": [
    { id: "slot-17-1", time: "۱۰:۰۰", isAvailable: true },
    { id: "slot-17-2", time: "۱۱:۰۰", isAvailable: true },
    { id: "slot-17-3", time: "۱۷:۰۰", isAvailable: true },
  ],
  "1404-08-18": [
    { id: "slot-18-1", time: "۱۴:۰۰", isAvailable: true },
    { id: "slot-18-2", time: "۱۵:۰۰", isAvailable: true },
    { id: "slot-18-3", time: "۱۶:۰۰", isAvailable: true },
  ],
  "1404-08-19": [
    { id: "slot-19-1", time: "۱۰:۰۰", isAvailable: true },
    { id: "slot-19-2", time: "۱۰:۳۰", isAvailable: true },
    { id: "slot-19-3", time: "۱۱:۰۰", isAvailable: true },
  ],
  "1404-08-22": [
    { id: "slot-22-1", time: "۰۹:۰۰", isAvailable: true },
    { id: "slot-22-2", time: "۱۱:۰۰", isAvailable: true },
    { id: "slot-22-3", time: "۱۵:۳۰", isAvailable: true },
  ],
  "1404-08-23": [
    { id: "slot-23-1", time: "۱۰:۰۰", isAvailable: true },
    { id: "slot-23-2", time: "۱۰:۳۰", isAvailable: true },
    { id: "slot-23-3", time: "۱۶:۰۰", isAvailable: true },
  ],
  "1404-08-24": [
    { id: "slot-24-1", time: "۱۱:۰۰", isAvailable: true },
    { id: "slot-24-2", time: "۱۱:۳۰", isAvailable: true },
    { id: "slot-24-3", time: "۱۴:۳۰", isAvailable: true },
  ],
  "1404-08-25": [
    { id: "slot-25-1", time: "۰۹:۳۰", isAvailable: true },
    { id: "slot-25-2", time: "۱۰:۰۰", isAvailable: true },
  ],
  "1404-08-26": [
    { id: "slot-26-1", time: "۱۴:۰۰", isAvailable: true },
    { id: "slot-26-2", time: "۱۵:۰۰", isAvailable: true },
    { id: "slot-26-3", time: "۱۶:۰۰", isAvailable: true },
  ],
  "1404-08-29": [
    { id: "slot-29-1", time: "۱۰:۰۰", isAvailable: true },
    { id: "slot-29-2", time: "۱۱:۰۰", isAvailable: true },
    { id: "slot-29-3", time: "۱۴:۰۰", isAvailable: true },
  ],
  "1404-08-30": [
    { id: "slot-30-1", time: "۰۹:۰۰", isAvailable: true },
    { id: "slot-30-2", time: "۱۰:۰۰", isAvailable: true },
    { id: "slot-30-3", time: "۱۵:۰۰", isAvailable: true },
  ],
};

const createMonthBookingDays = (
  monthPrefix: string
): readonly DoctorBookingDayItem[] => {
  const persianDigits = ["۰", "۱", "۲", "۳", "۴", "۵", "۶", "۷", "۸", "۹"];
  const toPersian = (num: number): string =>
    num
      .toString()
      .split("")
      .map((ch) => persianDigits[Number(ch)] ?? ch)
      .join("");

  return Array.from({ length: 30 }, (_, index) => {
    const dayNumber = index + 1;
    const formattedDay = dayNumber < 10 ? `0${dayNumber}` : `${dayNumber}`;
    const isHoliday = [6, 7, 13, 14, 20, 21, 27, 28].includes(dayNumber);

    return {
      date: `${monthPrefix}-${formattedDay}`,
      dayNumber,
      persianDayNumber: toPersian(dayNumber),
      status: isHoliday ? "holiday" : "available",
      isCurrentMonth: true,
    };
  });
};

const createStandardSlotsMap = (
  monthPrefix: string
): Record<string, readonly DoctorBookingTimeSlot[]> => {
  const map: Record<string, readonly DoctorBookingTimeSlot[]> = {};
  for (let day = 1; day <= 30; day++) {
    const isHoliday = [6, 7, 13, 14, 20, 21, 27, 28].includes(day);
    if (!isHoliday) {
      const formattedDay = day < 10 ? `0${day}` : `${day}`;
      const dateKey = `${monthPrefix}-${formattedDay}`;
      map[dateKey] = [
        { id: `slot-${monthPrefix}-${day}-1`, time: "۱۰:۰۰", isAvailable: true },
        { id: `slot-${monthPrefix}-${day}-2`, time: "۱۱:۳۰", isAvailable: true },
        { id: `slot-${monthPrefix}-${day}-3`, time: "۱۵:۰۰", isAvailable: true },
        { id: `slot-${monthPrefix}-${day}-4`, time: "۱۶:۳۰", isAvailable: true },
      ];
    }
  }
  return map;
};

export const DEFAULT_BOOKING_MONTHS: readonly DoctorBookingMonthData[] = [
  {
    id: "1404-07",
    title: "مهر ۱۴۰۴",
    days: createMonthBookingDays("1404-07"),
    slotsMap: createStandardSlotsMap("1404-07"),
  },
  {
    id: "1404-08",
    title: "آبان ۱۴۰۴",
    days: DEFAULT_BOOKING_DAYS,
    slotsMap: DEFAULT_BOOKING_SLOTS_MAP,
  },
  {
    id: "1404-09",
    title: "آذر ۱۴۰۴",
    days: createMonthBookingDays("1404-09"),
    slotsMap: createStandardSlotsMap("1404-09"),
  },
];



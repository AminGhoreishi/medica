import { TopDoctorsSlider } from "./TopDoctorsSlider";
import type { TopDoctorItem } from "@/types";

const TOP_DOCTORS: readonly TopDoctorItem[] = [
  {
    id: "doc-1",
    name: "دکتر فاطمه احمدی",
    specialty: "متخصص پوست و مو",
    rating: "۴.۸",
    reviewCount: "۲۲۷",
    location: "اصفهان، کلینیک گل‌ها",
    firstAvailableDate: "اولین نوبت: ۱۴۰۳/۰۵/۱۸",
    imageUrl: "/images/doctor-ahmadi.jpg",
    href: "/doctors/fatemeh-ahmadi",
  },
  {
    id: "doc-2",
    name: "دکتر علی رضایی",
    specialty: "متخصص داخلی",
    rating: "۴.۹",
    reviewCount: "۱۶۴",
    location: "مشهد، بیمارستان امام رضا",
    firstAvailableDate: "اولین نوبت: ۱۴۰۳/۰۵/۱۶",
    imageUrl: "/images/doctor-rezaei.jpg",
    href: "/doctors/ali-rezaei",
  },
  {
    id: "doc-3",
    name: "دکتر سمیه کریمی",
    specialty: "متخصص زنان و زایمان",
    rating: "۴.۹",
    reviewCount: "۲۴۲",
    location: "تهران، مرکز سلامت",
    firstAvailableDate: "اولین نوبت: ۱۴۰۳/۰۵/۱۲",
    imageUrl: "/images/doctor-karimi.jpg",
    href: "/doctors/somayeh-karimi",
  },
  {
    id: "doc-4",
    name: "دکتر محمدرضا جعفری",
    specialty: "متخصص قلب و عروق",
    rating: "۴.۸",
    reviewCount: "۳۱۲",
    location: "شیراز، کلینیک مهر",
    firstAvailableDate: "اولین نوبت: ۱۴۰۳/۰۵/۱۸",
    imageUrl: "/images/doctor-jafari.jpg",
    href: "/doctors/mohammadreza-jafari",
  },
  {
    id: "doc-5",
    name: "دکتر مریم حسینی",
    specialty: "متخصص کودکان",
    rating: "۴.۹",
    reviewCount: "۱۹۸",
    location: "تبریز، کلینیک کودکان",
    firstAvailableDate: "اولین نوبت: ۱۴۰۳/۰۵/۲۰",
    imageUrl: "/images/doctor-hero.jpg",
    href: "/doctors/maryam-hosseini",
  },
  {
    id: "doc-6",
    name: "دکتر کامران بهرامی",
    specialty: "متخصص مغز و اعصاب",
    rating: "۴.۷",
    reviewCount: "۱۷۵",
    location: "کرج، مجتمع پزشکی البرز",
    firstAvailableDate: "اولین نوبت: ۱۴۰۳/۰۵/۱۵",
    imageUrl: "/images/booking-steps-doctor.jpg",
    href: "/doctors/kamran-bahrami",
  },
];

export const TopDoctorsSection = () => {
  return (
    <section className="py-12 sm:py-16 overflow-hidden" dir="rtl">
      <div className="container mx-auto">
        <div className="text-center mb-8 sm:mb-10">
          <h2 className="text-2xl sm:text-3xl font-bold text-slate-800 font-morabba">
            مراکز برتر پذیرش
          </h2>
          <p className="text-slate-400 text-xs sm:text-sm font-dana mt-2 font-medium">
            معرفی پزشکان و مراکز درمانی با بیشترین امتیاز
          </p>
        </div>

        <TopDoctorsSlider doctors={TOP_DOCTORS} />
      </div>
    </section>
  );
};

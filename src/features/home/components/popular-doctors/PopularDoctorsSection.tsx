import { PopularDoctorsSlider } from "./PopularDoctorsSlider";
import type { PopularDoctorItem } from "@/types";

const POPULAR_DOCTORS: readonly PopularDoctorItem[] = [
  {
    id: "pop-doc-1",
    name: "دکتر آزاده محمدی",
    specialty: "متخصص پوست و مو",
    rating: "۴.۷",
    location: "اصفهان، کلینیک آفتاب",
    imageUrl: "/images/doctor-mohammadi.jpg",
    href: "/doctors/azadeh-mohammadi",
  },
  {
    id: "pop-doc-2",
    name: "دکتر مهدی کاظمی",
    specialty: "متخصص داخلی",
    rating: "۴.۸",
    location: "مشهد، بیمارستان امام رضا",
    imageUrl: "/images/doctor-kazemi.jpg",
    href: "/doctors/mehdi-kazemi",
  },
  {
    id: "pop-doc-3",
    name: "دکتر نرگس سلیمانی",
    specialty: "متخصص زنان و زایمان",
    rating: "۴.۸",
    location: "شیراز، کلینیک مهر",
    imageUrl: "/images/doctor-soleimani.jpg",
    href: "/doctors/narges-soleimani",
  },
  {
    id: "pop-doc-4",
    name: "دکتر حمید نادری",
    specialty: "متخصص قلب و عروق",
    rating: "۴.۹",
    location: "تهران، بیمارستان قلب",
    imageUrl: "/images/doctor-naderi.jpg",
    href: "/doctors/hamid-naderi",
  },
  {
    id: "pop-doc-5",
    name: "دکتر سارا شمس",
    specialty: "متخصص ارتوپدی",
    rating: "۴.۹",
    location: "تبریز، مرکز درمانی آریا",
    imageUrl: "/images/doctor-ahmadi.jpg",
    href: "/doctors/sara-shams",
  },
  {
    id: "pop-doc-6",
    name: "دکتر رضا مرادی",
    specialty: "متخصص گوارش و کبد",
    rating: "۴.۸",
    location: "رشت، کلینیک سلامت",
    imageUrl: "/images/doctor-rezaei.jpg",
    href: "/doctors/reza-moradi",
  },
];

export const PopularDoctorsSection = () => {
  return (
    <section className="py-12 sm:py-16 overflow-hidden" dir="rtl">
      <div className="container mx-auto">
        <div className="text-center mb-8 sm:mb-10">
          <h2 className="text-2xl sm:text-3xl font-bold text-slate-800 font-morabba">
            محبوب‌ترین پزشکان
          </h2>
          <p className="text-slate-400 text-xs sm:text-sm font-dana mt-2 font-medium">
            پزشکان پرطرفدار بر اساس میزان رزرو و امتیاز کاربران
          </p>
        </div>

        <PopularDoctorsSlider doctors={POPULAR_DOCTORS} />
      </div>
    </section>
  );
};

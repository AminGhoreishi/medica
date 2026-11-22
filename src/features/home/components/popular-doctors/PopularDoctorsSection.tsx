import { PopularDoctorsSlider } from "./PopularDoctorsSlider";
import { getPopularDoctors } from "../../services";
import type { PopularDoctorsSectionProps } from "@/types";

export const PopularDoctorsSection = async ({
  doctors: propDoctors,
}: PopularDoctorsSectionProps = {}) => {
  const doctors = propDoctors ?? (await getPopularDoctors());

  if (!doctors || doctors.length === 0) {
    return null;
  }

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

        <PopularDoctorsSlider doctors={doctors} />
      </div>
    </section>
  );
};

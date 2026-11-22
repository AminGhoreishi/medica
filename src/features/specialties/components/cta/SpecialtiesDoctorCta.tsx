import Link from "next/link";
import { LuUserPlus, LuCircleCheck } from "react-icons/lu";

export const SpecialtiesDoctorCta = () => {
  return (
    <section className="w-full relative overflow-hidden rounded-3xl bg-linear-to-l from-[#163a50] to-[#0096a6] text-white p-6 sm:p-10 shadow-lg">
      <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex flex-col gap-3 text-center md:text-right max-w-xl">
          <span className="inline-flex items-center gap-1.5 self-center md:self-start px-3 py-1 rounded-full bg-white/15 text-white text-xs font-semibold backdrop-blur-xs">
            <LuUserPlus className="w-3.5 h-3.5" />
            ویژه پزشکان و متخصصان
          </span>

          <h2 className="text-xl sm:text-2xl lg:text-3xl font-black font-morabba leading-tight">
            پزشک هستید؟ تخصص و مطب خود را در پزشک‌یاب ثبت کنید
          </h2>

          <p className="text-xs sm:text-sm text-cyan-50/90 leading-relaxed">
            با پیوستن به خانواده بزرگ پزشک‌یاب، صفحه اختصاصی نوبت‌دهی خود را فعال
            کرده و مدیریت مراجعان خود را هوشمند و آنلاین کنید.
          </p>

          <div className="flex flex-wrap items-center justify-center md:justify-start gap-4 text-xs font-medium text-cyan-50 pt-1">
            <span className="flex items-center gap-1">
              <LuCircleCheck className="w-4 h-4 text-emerald-300" />
              مدیریت هوشمند تقویم کاری
            </span>
            <span className="flex items-center gap-1">
              <LuCircleCheck className="w-4 h-4 text-emerald-300" />
              کاهش کنسلی نوبت‌ها
            </span>
          </div>
        </div>

        <Link
          href="/dashboard/become-doctor"
          className="shrink-0 px-6 py-3.5 rounded-2xl bg-white text-[#163a50] text-xs sm:text-sm font-bold hover:bg-cyan-50 transition-all shadow-md hover:scale-105 active:scale-95"
        >
          ثبت‌نام و عضویت پزشکان
        </Link>
      </div>
    </section>
  );
};

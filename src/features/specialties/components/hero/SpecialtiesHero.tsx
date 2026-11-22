import { LuHeartPulse, LuShieldCheck, LuSparkles, LuUsers } from "react-icons/lu";

export const SpecialtiesHero = () => {
  return (
    <section className="flex flex-col items-center text-center max-w-3xl mx-auto px-4">
      <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-50 border border-cyan-200/60 text-[#0096a6] text-xs font-semibold mb-4">
        <LuSparkles className="w-3.5 h-3.5" />
        <span>لیست کامل تخصص‌ها و خدمات پزشکی</span>
      </div>

      <h1 className="text-2xl sm:text-4xl lg:text-5xl font-black text-[#163a50] tracking-tight font-morabba leading-tight">
        تخصص‌های پزشکی و سلامت
      </h1>

      <p className="mt-3 sm:mt-4 text-xs sm:text-base text-slate-500 font-medium leading-relaxed max-w-2xl">
        از میان بیش از ۳۰ تخصص و صدها پزشک مجرب و تایید شده، تخصص مورد نظر خود را
        انتخاب کرده و در سریع‌ترین زمان ممکن نوبت آنلاین دریافت کنید.
      </p>

      <div className="mt-6 flex flex-wrap items-center justify-center gap-3 sm:gap-6 text-xs font-semibold text-slate-600">
        <div className="flex items-center gap-1.5 bg-slate-50 px-3 py-1.5 rounded-xl border border-slate-200/60">
          <LuUsers className="w-4 h-4 text-[#0096a6]" />
          <span>+۲,۵۰۰ پزشک متخصص</span>
        </div>
        <div className="flex items-center gap-1.5 bg-slate-50 px-3 py-1.5 rounded-xl border border-slate-200/60">
          <LuHeartPulse className="w-4 h-4 text-rose-500" />
          <span>نوبت‌دهی آنلاین ۲۴ ساعته</span>
        </div>
        <div className="flex items-center gap-1.5 bg-slate-50 px-3 py-1.5 rounded-xl border border-slate-200/60">
          <LuShieldCheck className="w-4 h-4 text-emerald-600" />
          <span>دارای تاییدیه نظام پزشکی</span>
        </div>
      </div>
    </section>
  );
};

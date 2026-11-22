import Link from "next/link";
import {
  LuHouse,
  LuSearch,
  LuHeartPulse,
  LuArrowLeft,
  LuStethoscope,
} from "react-icons/lu";
import { NOT_FOUND_QUICK_LINKS } from "../constants/not-found.constants";
import type { NotFoundViewProps } from "@/types";

export const NotFoundView = ({ className }: NotFoundViewProps) => {
  return (
    <main
      className={`min-h-[70vh] flex flex-col items-center justify-center py-12 lg:py-16 px-4 ${
        className ?? ""
      }`}
      dir="rtl"
    >
      <div className="w-full max-w-2xl mx-auto flex flex-col items-center text-center">
        <div className="relative flex items-center justify-center mb-6">
          <div className="absolute w-44 h-44 rounded-full bg-cyan-100/60 blur-3xl -z-10" />
          <div className="w-24 h-24 rounded-3xl bg-gradient-to-tr from-[#0096a6]/15 via-sky-100 to-blue-50 border border-sky-200/60 flex items-center justify-center shadow-lg shadow-sky-900/5">
            <LuStethoscope className="w-12 h-12 text-[#0096a6]" />
          </div>
          <span className="absolute -bottom-2 -right-2 w-9 h-9 rounded-xl bg-[#f97316] text-white flex items-center justify-center shadow-md">
            <LuHeartPulse className="w-5 h-5 animate-pulse" />
          </span>
        </div>

        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-sky-50 text-[#0096a6] border border-sky-200/60 font-dana ss02 mb-3">
          خطای ۴۰۴ • نشانی نامعتبر
        </span>

        <h1 className="text-2xl sm:text-3xl lg:text-4xl font-black text-[#163a50] tracking-tight font-morabba">
          صفحه مورد نظر یافت نشد!
        </h1>

        <p className="mt-3 text-xs sm:text-sm text-slate-500 max-w-md leading-relaxed">
          متأسفانه صفحه‌ای که به دنبال آن بودید جابه‌جا شده یا وجود ندارد. می‌توانید
          از طریق لینک‌های زیر به مسیر درست هدایت شوید.
        </p>

        <div className="mt-6 flex flex-wrap items-center justify-center gap-3 w-full sm:w-auto">
          <Link
            href="/"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 h-11 px-6 rounded-xl bg-[#0096a6] hover:bg-[#007f8c] active:bg-[#006e7a] text-white text-xs sm:text-sm font-bold shadow-md shadow-cyan-900/10 transition-all duration-200"
          >
            <LuHouse className="w-4 h-4" />
            <span>صفحه اصلی</span>
          </Link>

          <Link
            href="/doctors"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 h-11 px-6 rounded-xl bg-white hover:bg-slate-50 active:bg-slate-100 text-[#163a50] border border-slate-200 text-xs sm:text-sm font-bold transition-all duration-200 shadow-xs"
          >
            <LuSearch className="w-4 h-4 text-slate-400" />
            <span>جستجوی پزشکان</span>
          </Link>
        </div>

        <div className="w-full mt-10 pt-8 border-t border-slate-200/80">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {NOT_FOUND_QUICK_LINKS.map((link) => (
              <Link
                key={link.id}
                href={link.href}
                className="group p-3.5 bg-white rounded-2xl border border-slate-200/70 hover:border-[#0096a6]/50 hover:shadow-md transition-all duration-200 text-right flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-slate-800 group-hover:text-[#0096a6] transition-colors">
                      {link.title}
                    </span>
                    <LuArrowLeft className="w-3.5 h-3.5 text-slate-400 group-hover:text-[#0096a6] group-hover:-translate-x-1 transition-all" />
                  </div>
                  <p className="mt-1 text-[11px] text-slate-400 leading-relaxed line-clamp-2">
                    {link.description}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </main>
  );
};

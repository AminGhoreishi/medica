"use client";

import Link from "next/link";
import { LuTriangleAlert, LuRotateCcw, LuHouse } from "react-icons/lu";
import { cn } from "@/lib/utils";
import type { ErrorViewProps } from "@/types";

export const ErrorView = ({
  title = "خطای غیرمنتظره‌ای رخ داد!",
  description = "متأسفانه در پردازش درخواست شما مشکلی پیش آمد. لطفاً دوباره تلاش کنید یا به صفحه اصلی بازگردید.",
  digest,
  homeHref = "/",
  homeLabel = "صفحه اصلی",
  isGlobal = false,
  onReset,
  className,
}: ErrorViewProps) => {
  return (
    <main
      className={cn(
        "min-h-[70vh] flex flex-col items-center justify-center py-12 lg:py-16 px-4",
        className
      )}
      dir="rtl"
    >
      <div className="w-full max-w-xl mx-auto flex flex-col items-center text-center">
        <div className="relative flex items-center justify-center mb-6">
          <div className="absolute w-40 h-40 rounded-full bg-rose-100/70 blur-3xl -z-10" />
          <div className="w-24 h-24 rounded-3xl bg-gradient-to-tr from-rose-500/15 via-rose-50 to-orange-50 border border-rose-200/70 flex items-center justify-center shadow-lg shadow-rose-900/5">
            <LuTriangleAlert className="w-11 h-11 text-rose-600" />
          </div>
        </div>

        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-rose-50 text-rose-700 border border-rose-200/70 font-dana mb-3">
          خطای سیستم
        </span>

        <h1 className="text-2xl sm:text-3xl font-black text-[#163a50] tracking-tight font-morabba">
          {title}
        </h1>

        <p className="mt-3 text-xs sm:text-sm text-slate-500 max-w-md leading-relaxed">
          {description}
        </p>

        {digest ? (
          <p className="mt-3 px-3 py-1 rounded-lg bg-slate-100 text-slate-500 text-[11px] font-mono">
            کد پیگیری خطا: {digest}
          </p>
        ) : null}

        <div className="mt-7 flex flex-wrap items-center justify-center gap-3 w-full sm:w-auto">
          {onReset ? (
            <button
              type="button"
              onClick={onReset}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 h-11 px-6 rounded-xl bg-[#0096a6] hover:bg-[#007f8c] active:bg-[#006e7a] text-white text-xs sm:text-sm font-bold shadow-md shadow-cyan-900/10 transition-all duration-200 cursor-pointer"
            >
              <LuRotateCcw className="w-4 h-4" />
              <span>تلاش مجدد</span>
            </button>
          ) : null}

          {isGlobal ? (
            <a
              href={homeHref}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 h-11 px-6 rounded-xl bg-white hover:bg-slate-50 active:bg-slate-100 text-[#163a50] border border-slate-200 text-xs sm:text-sm font-bold transition-all duration-200 shadow-xs"
            >
              <LuHouse className="w-4 h-4 text-slate-400" />
              <span>{homeLabel}</span>
            </a>
          ) : (
            <Link
              href={homeHref}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 h-11 px-6 rounded-xl bg-white hover:bg-slate-50 active:bg-slate-100 text-[#163a50] border border-slate-200 text-xs sm:text-sm font-bold transition-all duration-200 shadow-xs"
            >
              <LuHouse className="w-4 h-4 text-slate-400" />
              <span>{homeLabel}</span>
            </Link>
          )}
        </div>
      </div>
    </main>
  );
};

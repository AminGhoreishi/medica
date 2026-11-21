import Link from "next/link";
import { LuChevronLeft, LuHeadphones } from "react-icons/lu";
import type { ContactHeaderProps } from "@/types";

export const ContactHeader = ({ className }: ContactHeaderProps) => {
  return (
    <div
      className={`flex flex-col items-center text-center max-w-2xl mx-auto space-y-4 ${
        className ?? ""
      }`}
      dir="rtl"
    >
      <div className="flex items-center gap-2 text-xs text-slate-400">
        <Link href="/" className="hover:text-slate-600 transition-colors">
          صفحه اصلی
        </Link>
        <LuChevronLeft className="w-3.5 h-3.5" />
        <span className="text-[#0096a6] font-semibold">تماس با ما</span>
      </div>

      <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-50 border border-cyan-200/70 text-[#0096a6] text-xs font-semibold">
        <LuHeadphones className="w-3.5 h-3.5" />
        <span>مرکز پاسخگویی و پشتیبانی پزشک‌یاب</span>
      </div>

      <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 leading-tight">
        همواره در کنار شما هستیم؛ پاسخگوی سوالات و همراه سلامت شما
      </h1>

      <p className="text-xs sm:text-sm text-slate-500 leading-relaxed max-w-lg">
        تیم پشتیبانی و کارشناسان پزشک‌یاب در تمامی مراحل نوبت‌دهی، استرداد وجه و ارتباط با پزشکان
        آماده پاسخگویی به شما هستند.
      </p>
    </div>
  );
};

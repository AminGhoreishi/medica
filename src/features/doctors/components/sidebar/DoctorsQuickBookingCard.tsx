import Link from "next/link";
import { LuArrowLeft } from "react-icons/lu";
import type { DoctorsQuickBookingCardProps } from "@/types";

export const DoctorsQuickBookingCard = ({
  className,
}: DoctorsQuickBookingCardProps) => {
  return (
    <div
      className={`w-full bg-gradient-to-b from-[#eaf4fe] via-[#f0f7ff] to-[#e6f1fe] rounded-3xl border border-sky-100/80 p-6 flex flex-col items-center text-center gap-5 shadow-xs ${
        className ?? ""
      }`}
      dir="rtl"
    >
      <div className="relative flex items-center justify-center pt-2">
        <svg
          width="110"
          height="100"
          viewBox="0 0 110 100"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="drop-shadow-sm select-none"
          aria-hidden="true"
        >
          <rect
            x="20"
            y="16"
            width="65"
            height="62"
            rx="10"
            fill="white"
            stroke="#dbeafe"
            strokeWidth="1.5"
          />
          <path
            d="M20 26C20 20.4772 24.4772 16 30 16H75C80.5228 16 85 20.4772 85 26V32H20V26Z"
            fill="#0284c7"
          />
          <rect x="32" y="11" width="5" height="10" rx="2.5" fill="#0369a1" />
          <rect x="68" y="11" width="5" height="10" rx="2.5" fill="#0369a1" />

          <rect x="29" y="40" width="9" height="7" rx="2" fill="#e0f2fe" />
          <rect x="42" y="40" width="9" height="7" rx="2" fill="#e0f2fe" />
          <rect x="55" y="40" width="9" height="7" rx="2" fill="#e0f2fe" />
          <rect x="68" y="40" width="9" height="7" rx="2" fill="#e0f2fe" />

          <rect x="29" y="52" width="9" height="7" rx="2" fill="#e0f2fe" />
          <rect x="42" y="52" width="9" height="7" rx="2" fill="#e0f2fe" />
          <rect x="55" y="52" width="9" height="7" rx="2" fill="#e0f2fe" />

          <rect x="29" y="64" width="9" height="7" rx="2" fill="#e0f2fe" />
          <rect x="42" y="64" width="9" height="7" rx="2" fill="#e0f2fe" />

          <circle
            cx="76"
            cy="68"
            r="18"
            fill="white"
            stroke="#0284c7"
            strokeWidth="3.5"
          />
          <path
            d="M76 58V68H83"
            stroke="#0284c7"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>

      <div className="flex flex-col gap-1 text-center">
        <span className="text-lg sm:text-xl font-black text-[#163a50] leading-snug">
          نوبت خود را
        </span>
        <span className="text-lg sm:text-xl font-black text-[#163a50] leading-snug">
          به‌راحتی رزرو کنید
        </span>
      </div>

      <Link
        href="/doctors"
        className="bg-[#0066cc] hover:bg-[#0052a3] active:bg-[#004080] text-white text-xs sm:text-sm font-bold py-2.5 px-6 rounded-full inline-flex items-center gap-2 shadow-md shadow-blue-500/25 transition-all cursor-pointer"
      >
        <span>رزرو نوبت سریع</span>
        <LuArrowLeft className="w-4 h-4 shrink-0" />
      </Link>
    </div>
  );
};


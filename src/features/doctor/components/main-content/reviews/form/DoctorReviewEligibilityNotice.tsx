import Link from "next/link";
import { LuInfo } from "react-icons/lu";
import type { DoctorReviewEligibilityNoticeProps } from "@/types";

export const DoctorReviewEligibilityNotice = ({
  eligibilityMessage,
  className,
}: DoctorReviewEligibilityNoticeProps) => {
  return (
    <div
      className={`bg-amber-50/70 border border-amber-200/60 rounded-2xl p-4 sm:p-5 flex items-start gap-3.5 ${
        className ?? ""
      }`}
    >
      <LuInfo className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
      <div className="flex-1">
        <h4 className="text-amber-900 font-bold text-sm">ثبت نظر و امتیاز</h4>
        <p className="text-amber-700 text-xs sm:text-sm mt-1 leading-relaxed">
          {eligibilityMessage ??
            "تنها بیمارانی که نوبت تایید یا تکمیل‌شده نزد این پزشک دارند مجاز به ثبت نظر هستند."}
        </p>
        {eligibilityMessage?.includes("وارد") && (
          <Link
            href="/login"
            className="inline-flex items-center text-xs font-bold text-amber-900 hover:text-amber-700 underline mt-2"
          >
            ورود به حساب کاربری
          </Link>
        )}
      </div>
    </div>
  );
};

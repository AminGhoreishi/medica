import { FaStar, FaCheck } from "react-icons/fa6";
import { LuUser, LuMessageSquare } from "react-icons/lu";
import { toPersianDigits } from "@/utils";
import type { DoctorReviewsListProps } from "@/types";

const STAR_INDICES = [1, 2, 3, 4, 5] as const;

export const DoctorReviewsList = ({
  ratingInfo,
  reviews = [],
  className,
}: DoctorReviewsListProps) => {
  return (
    <div className={`flex flex-col gap-4 ${className ?? ""}`}>
      <div className="bg-slate-50 rounded-2xl p-4 sm:p-5 border border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-4 font-dana ss02">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-2xl bg-white shadow-xs border border-slate-100 flex items-center justify-center text-slate-800 font-bold text-xl">
            {toPersianDigits(ratingInfo.rating)}
          </div>
          <div>
            <div className="flex items-center gap-1">
              {STAR_INDICES.map((star) => (
                <FaStar
                  key={star}
                  className={`w-4 h-4 ${
                    star <= Math.round(ratingInfo.rating)
                      ? "text-amber-400 fill-amber-400"
                      : "text-slate-200 fill-slate-200"
                  }`}
                />
              ))}
            </div>
            <p className="text-slate-500 text-xs mt-1">
              امتیاز {toPersianDigits(ratingInfo.rating)} از ۵
            </p>
          </div>
        </div>

        <div className="text-slate-500 text-xs sm:text-sm text-center sm:text-left">
          مجموع{" "}
          <span className="font-bold text-slate-700">
            {toPersianDigits(ratingInfo.reviewsCount)}
          </span>{" "}
          نظر ثبت‌شده بیماران
        </div>
      </div>

      {reviews.length === 0 ? (
        <div className="bg-white rounded-2xl border border-dashed border-slate-200 p-8 text-center flex flex-col items-center justify-center gap-2">
          <LuMessageSquare className="w-8 h-8 text-slate-300" />
          <p className="text-slate-500 text-sm font-medium">
            هنوز دیدگاهی برای این پزشک ثبت نشده است.
          </p>
          <p className="text-slate-400 text-xs">
            بیمارانی که نوبت خود را تکمیل کرده‌اند می‌توانند اولین نظر را ثبت کنند.
          </p>
        </div>
      ) : (
        <div className="flex flex-col gap-3">
          {reviews.map((review) => (
            <div
              key={review.id}
              className="bg-white rounded-2xl p-4 sm:p-5 border border-slate-100 shadow-[0_2px_10px_-2px_rgba(0,0,0,0.03)] flex flex-col gap-3"
            >
              <div className="flex items-center justify-between flex-wrap gap-2">
                <div className="flex items-center gap-2.5">
                  <div className="w-9 h-9 rounded-full bg-sky-50 text-[#0096a6] flex items-center justify-center">
                    <LuUser className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="flex items-center gap-1.5">
                      <span className="text-slate-800 font-bold text-sm">
                        {review.patientName}
                      </span>
                      <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded-full bg-emerald-50 text-emerald-600 text-[10px] font-medium font-dana">
                        <FaCheck className="w-2.5 h-2.5" />
                        بیمار تاییدشده
                      </span>
                    </div>
                    <span className="text-slate-400 text-xs font-dana ss02">
                      {review.date}
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-1 font-dana ss02">
                  {STAR_INDICES.map((star) => (
                    <FaStar
                      key={star}
                      className={`w-3.5 h-3.5 ${
                        star <= review.rating
                          ? "text-amber-400 fill-amber-400"
                          : "text-slate-200 fill-slate-200"
                      }`}
                    />
                  ))}
                </div>
              </div>

              <p className="text-slate-600 text-xs sm:text-sm leading-relaxed pr-11">
                {review.comment}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

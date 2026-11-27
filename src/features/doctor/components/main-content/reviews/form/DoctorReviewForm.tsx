"use client";

import { useState, useTransition } from "react";
import { FaCheck } from "react-icons/fa6";
import { LuSend } from "react-icons/lu";
import { createDoctorReviewAction } from "../../../../actions/review.actions";
import { DoctorReviewEligibilityNotice } from "./DoctorReviewEligibilityNotice";
import { DoctorReviewRatingPicker } from "./DoctorReviewRatingPicker";
import type { DoctorReviewFormProps } from "@/types";

const STAR_LABELS: Record<number, string> = {
  1: "ضعیف",
  2: "متوسط",
  3: "خوب",
  4: "خیلی خوب",
  5: "بسیار عالی",
};

export const DoctorReviewForm = ({
  doctorId,
  doctorSlug,
  canReview = false,
  eligibilityMessage,
  className,
}: DoctorReviewFormProps) => {
  const [rating, setRating] = useState(5);
  const [hoveredRating, setHoveredRating] = useState(0);
  const [comment, setComment] = useState("");
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

  if (!canReview) {
    return (
      <DoctorReviewEligibilityNotice
        eligibilityMessage={eligibilityMessage}
        className={className}
      />
    );
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (comment.trim().length < 5) {
      setErrorMessage("لطفاً حداقل ۵ کاراکتر برای نظر خود وارد کنید");
      return;
    }

    setErrorMessage(null);
    startTransition(async () => {
      const result = await createDoctorReviewAction({
        doctorId,
        doctorSlug,
        rating,
        comment: comment.trim(),
      });

      if (!result.success) {
        setErrorMessage(result.message ?? "خطایی در ثبت نظر رخ داد");
        return;
      }

      setSuccessMessage(result.message ?? "نظر و امتیاز شما با موفقیت ثبت شد");
      setComment("");
    });
  };

  return (
    <form
      onSubmit={handleSubmit}
      className={`bg-white rounded-2xl p-4 sm:p-6 border border-slate-100 shadow-[0_4px_20px_-4px_rgba(0,0,0,0.05)] flex flex-col gap-4 ${
        className ?? ""
      }`}
    >
      <div className="flex items-center justify-between flex-wrap gap-2">
        <h4 className="text-slate-800 font-bold text-sm sm:text-base">
          ثبت نظر و امتیاز برای پزشک
        </h4>
        <span className="text-xs text-[#0096a6] font-medium font-dana">
          {STAR_LABELS[hoveredRating || rating]}
        </span>
      </div>

      <DoctorReviewRatingPicker
        rating={rating}
        hoveredRating={hoveredRating}
        onRatingChange={setRating}
        onHoverChange={setHoveredRating}
      />

      <textarea
        value={comment}
        onChange={(e) => setComment(e.target.value)}
        placeholder="تجربه و نظر خود درباره ویزیت، برخورد پزشک و روند درمان را بنویسید..."
        rows={4}
        className="w-full rounded-xl border border-slate-200 p-3 text-xs sm:text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none focus:border-[#0096a6] transition-colors resize-none"
      />

      {errorMessage && (
        <p className="text-rose-500 text-xs font-medium">{errorMessage}</p>
      )}

      {successMessage && (
        <div className="flex items-center gap-2 text-emerald-600 text-xs font-medium">
          <FaCheck className="w-4 h-4 shrink-0" />
          <span>{successMessage}</span>
        </div>
      )}

      <button
        type="submit"
        disabled={isPending || comment.trim().length < 5}
        className="w-full sm:w-auto self-start px-6 py-2.5 rounded-xl bg-[#0096a6] hover:bg-[#007f8c] active:bg-[#006e7a] text-white font-medium text-xs sm:text-sm transition-all duration-200 disabled:opacity-50 disabled:pointer-events-none cursor-pointer flex items-center justify-center gap-2"
      >
        <LuSend className="w-4 h-4" />
        <span>{isPending ? "در حال ثبت..." : "ارسال دیدگاه"}</span>
      </button>
    </form>
  );
};

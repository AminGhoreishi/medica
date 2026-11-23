import { FaStar } from "react-icons/fa6";
import type { DoctorReviewRatingPickerProps } from "@/types";

const STARS = [1, 2, 3, 4, 5] as const;

export const DoctorReviewRatingPicker = ({
  rating,
  hoveredRating,
  onRatingChange,
  onHoverChange,
}: DoctorReviewRatingPickerProps) => {
  return (
    <div className="flex items-center gap-1.5" dir="ltr">
      {STARS.map((star) => (
        <button
          key={star}
          type="button"
          onClick={() => onRatingChange(star)}
          onMouseEnter={() => onHoverChange(star)}
          onMouseLeave={() => onHoverChange(0)}
          className="p-1 cursor-pointer transition-transform hover:scale-110 active:scale-95"
          aria-label={`امتیاز ${star} ستاره`}
        >
          <FaStar
            className={`w-6 h-6 transition-colors ${
              star <= (hoveredRating || rating)
                ? "text-amber-400 fill-amber-400"
                : "text-slate-200 fill-slate-200"
            }`}
          />
        </button>
      ))}
    </div>
  );
};

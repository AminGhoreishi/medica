import { FaStar } from "react-icons/fa6";
import type { DoctorRatingBadgeProps } from "@/types";

const STAR_INDICES = [0, 1, 2, 3, 4] as const;

export const DoctorRatingBadge = ({
  ratingInfo,
  className,
}: DoctorRatingBadgeProps) => {
  const { rating, maxRating = 5, reviewsCount } = ratingInfo;

  return (
    <div
      className={`flex items-center gap-1.5 text-xs text-slate-500 font-dana flex-wrap ${className ?? ""}`}
    >
      <span className="font-bold text-slate-800 text-sm">{rating}</span>

      <div className="flex items-center gap-0.5">
        {STAR_INDICES.map((index) => (
          <FaStar
            key={index}
            className="w-3.5 h-3.5 text-amber-400 fill-amber-400"
          />
        ))}
      </div>

      <span className="text-slate-500">
        ({rating} از {maxRating})
      </span>

      <span className="text-slate-400">({reviewsCount} نظر بیماران)</span>
    </div>
  );
};


import { LuMessageSquare } from "react-icons/lu";
import { DoctorReviewsList } from "./DoctorReviewsList";
import { DoctorReviewForm } from "./DoctorReviewForm";
import type { DoctorReviewsSectionProps } from "@/types";

export const DoctorReviewsSection = ({
  doctorId,
  doctorSlug,
  ratingInfo,
  reviews = [],
  canReview = false,
  eligibilityMessage,
  className,
}: DoctorReviewsSectionProps) => {
  return (
    <section className={`flex flex-col gap-4 ${className ?? ""}`} id="reviews">
      <div className="flex items-center gap-2">
        <LuMessageSquare className="w-5 h-5 text-[#0096a6] shrink-0" />
        <h2 className="text-base sm:text-lg font-bold text-slate-800">
          نظرات و امتیازهای بیماران
        </h2>
      </div>

      <DoctorReviewsList ratingInfo={ratingInfo} reviews={reviews} />

      <DoctorReviewForm
        doctorId={doctorId}
        doctorSlug={doctorSlug}
        canReview={canReview}
        eligibilityMessage={eligibilityMessage}
      />
    </section>
  );
};

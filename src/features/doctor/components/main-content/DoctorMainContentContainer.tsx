import { notFound } from "next/navigation";
import { DoctorMainContent } from "./DoctorMainContent";
import { getDoctorWithSchedule } from "../../services";
import type { DoctorMainContentContainerProps } from "@/types";

export const DoctorMainContentContainer = async ({
  params,
  className,
}: DoctorMainContentContainerProps) => {
  const { slug } = await params;
  const result = await getDoctorWithSchedule(slug);

  if (!result?.doctor) {
    notFound();
  }

  return (
    <DoctorMainContent
      doctor={result.doctor}
      schedule={result.schedule}
      bookedSlots={result.bookedSlots}
      isBookmarked={result.isBookmarked}
      reviews={result.reviews}
      canReview={result.canReview}
      reviewEligibilityMessage={result.reviewEligibilityMessage}
      className={className}
    />
  );
};

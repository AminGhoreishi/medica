import { DoctorBreadcrumb, DoctorRatingBadge, DoctorBioSection } from "./bio";
import { DoctorServicesSelector } from "./services";
import { DoctorBookingContainer } from "./booking";
import { DoctorWorkingHours } from "./working-hours";
import { DoctorGallery } from "./gallery";
import { DoctorReviewsSection } from "./reviews";
import { DoctorSimilarDoctors } from "./similar-doctors";
import type { DoctorMainContentProps } from "@/types";

export const DoctorMainContent = ({
  className,
  doctor,
  schedule,
  bookedSlots,
  isBookmarked,
  reviews,
  canReview,
  reviewEligibilityMessage,
}: DoctorMainContentProps) => {
  return (
    <section className={`flex flex-col gap-6 ${className ?? ""}`}>
      <DoctorBreadcrumb items={doctor.breadcrumbItems} />
      <DoctorRatingBadge ratingInfo={doctor.ratingInfo} className="mt-1" />
      <DoctorBioSection
        doctorId={doctor.id}
        name={doctor.name}
        specialty={doctor.specialty}
        bioSummary={doctor.bioSummary}
        bioFull={doctor.bioFull}
        isBookmarked={isBookmarked}
        className="mt-1"
      />
      <DoctorGallery images={doctor.galleryImages} className="mt-1" />
      <DoctorServicesSelector
        services={doctor.services}
        doctorName={doctor.name}
        className="mt-1"
      />
      <DoctorWorkingHours workingDays={doctor.workingDays} className="mt-1" />
      <DoctorBookingContainer
        schedule={schedule}
        doctorName={doctor.name}
        doctorSlug={doctor.slug}
        bookedSlots={bookedSlots}
        className="mt-1"
      />
      <DoctorReviewsSection
        doctorId={doctor.id ?? ""}
        doctorSlug={doctor.slug}
        ratingInfo={doctor.ratingInfo}
        reviews={reviews}
        canReview={canReview}
        eligibilityMessage={reviewEligibilityMessage}
        className="mt-1"
      />
      <DoctorSimilarDoctors doctors={doctor.similarDoctors} className="mt-1" />
    </section>
  );
};

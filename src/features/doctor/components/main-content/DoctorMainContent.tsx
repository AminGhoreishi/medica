import {
  DoctorBreadcrumb,
  DoctorRatingBadge,
  DoctorBioSection,
} from "./bio";
import { DoctorServicesSelector } from "./services";
import { DoctorBookingContainer } from "./booking";
import { DoctorWorkingHours } from "./working-hours";
import { DoctorGallery } from "./gallery";
import { DoctorSimilarDoctors } from "./similar-doctors";
import { DEFAULT_DOCTOR_DETAIL } from "../../constants";
import type { DoctorMainContentProps } from "@/types";

export const DoctorMainContent = ({
  className,
  doctor = DEFAULT_DOCTOR_DETAIL,
}: DoctorMainContentProps) => {
  return (
    <section className={`flex flex-col gap-6 ${className ?? ""}`}>
      <DoctorBreadcrumb items={doctor.breadcrumbItems} />
      <DoctorRatingBadge ratingInfo={doctor.ratingInfo} className="mt-1" />
      <DoctorBioSection
        name={doctor.name}
        specialty={doctor.specialty}
        bioSummary={doctor.bioSummary}
        bioFull={doctor.bioFull}
        className="mt-1"
      />
      <DoctorGallery
        images={doctor.galleryImages}
        className="mt-1"
      />
      <DoctorServicesSelector
        services={doctor.services}
        doctorName={doctor.name}
        className="mt-1"
      />
       <DoctorWorkingHours
        workingDays={doctor.workingDays}
        className="mt-1"
      />
      <DoctorBookingContainer className="mt-1" />
      <DoctorSimilarDoctors
        doctors={doctor.similarDoctors}
        className="mt-1"
      />
    </section>
  );
};

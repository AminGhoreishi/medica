import { DoctorSidebarProfile } from "./DoctorSidebarProfile";
import { DoctorSidebarHighlights } from "./DoctorSidebarHighlights";
import { DoctorSidebarServices } from "./DoctorSidebarServices";
import { DoctorSidebarBookingButton } from "./DoctorSidebarBookingButton";
import type { DoctorSidebarProps } from "@/types";

export const DoctorSidebar = ({ className, doctor }: DoctorSidebarProps) => {
  if (!doctor) {
    return null;
  }

  return (
    <aside
      className={`bg-white rounded-3xl border border-slate-100 p-4 sm:p-5 shadow-[0_4px_20px_-4px_rgba(0,0,0,0.05)] flex flex-col gap-4 ${
        className ?? ""
      }`}
    >
      <DoctorSidebarProfile
        name={doctor.name}
        specialty={doctor.specialty}
        subSpecialty={doctor.subSpecialty}
        medicalCouncilCode={doctor.medicalCouncilCode}
        imageUrl={doctor.imageUrl}
        isVerified={doctor.isVerified}
      />
      {doctor.highlights && doctor.highlights.length > 0 && (
        <DoctorSidebarHighlights highlights={doctor.highlights} />
      )}
      {doctor.services && doctor.services.length > 0 && (
        <DoctorSidebarServices services={doctor.services} />
      )}
      <DoctorSidebarBookingButton href={doctor.bookingHref} />
    </aside>
  );
};

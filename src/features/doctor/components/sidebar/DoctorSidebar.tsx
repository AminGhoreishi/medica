import { DoctorSidebarProfile } from "./DoctorSidebarProfile";
import { DoctorSidebarHighlights } from "./DoctorSidebarHighlights";
import { DoctorSidebarServices } from "./DoctorSidebarServices";
import { DoctorSidebarBookingButton } from "./DoctorSidebarBookingButton";
import { DEFAULT_DOCTOR_DATA } from "../../constants";
import type { DoctorSidebarProps } from "@/types";

export const DoctorSidebar = ({
  className,
  doctor = DEFAULT_DOCTOR_DATA,
}: DoctorSidebarProps) => {
  return (
    <aside
      className={`bg-white rounded-3xl border border-slate-100 p-4 sm:p-5 shadow-[0_4px_20px_-4px_rgba(0,0,0,0.05)] flex flex-col gap-4 ${className ?? ""}`}
    >
      <DoctorSidebarProfile
        name={doctor.name}
        specialty={doctor.specialty}
        subSpecialty={doctor.subSpecialty}
        medicalCouncilCode={doctor.medicalCouncilCode}
        imageUrl={doctor.imageUrl}
        isVerified={doctor.isVerified}
      />
      <DoctorSidebarHighlights highlights={doctor.highlights} />
      <DoctorSidebarServices services={doctor.services} />
      <DoctorSidebarBookingButton href={doctor.bookingHref} />
    </aside>
  );
};

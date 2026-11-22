import { DoctorsCitiesFilter } from "./DoctorsCitiesFilter";
import { DoctorsSpecialtiesFilter } from "./DoctorsSpecialtiesFilter";
import { DoctorsQuickBookingCard } from "./DoctorsQuickBookingCard";
import type { DoctorsSidebarProps } from "@/types";

export const DoctorsSidebar = ({ className }: DoctorsSidebarProps) => {
  return (
    <div className={`flex flex-col gap-6 w-full ${className ?? ""}`} dir="rtl">
      <DoctorsCitiesFilter />
      <DoctorsSpecialtiesFilter />
      <DoctorsQuickBookingCard />
    </div>
  );
};

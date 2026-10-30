import { LuUsers } from "react-icons/lu";
import { DoctorSimilarCard } from "./DoctorSimilarCard";
import { DEFAULT_SIMILAR_DOCTORS } from "../../../constants";
import type { DoctorSimilarDoctorsProps } from "@/types";

export const DoctorSimilarDoctors = ({
  doctors = DEFAULT_SIMILAR_DOCTORS,
  title = "پزشکان مشابه در این تخصص",
  className,
}: DoctorSimilarDoctorsProps) => {
  return (
    <div className={`flex flex-col gap-3.5 ${className ?? ""}`}>
      <div className="flex items-center gap-2">
        <LuUsers className="w-5 h-5 text-blue-500 shrink-0" />
        <h2 className="text-base sm:text-lg font-bold text-slate-800">
          {title}
        </h2>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {doctors.map((doctor) => (
          <DoctorSimilarCard key={doctor.id} doctor={doctor} />
        ))}
      </div>
    </div>
  );
};


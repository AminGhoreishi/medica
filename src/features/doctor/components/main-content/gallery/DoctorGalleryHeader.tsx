import { LuImage } from "react-icons/lu";
import type { DoctorGalleryHeaderProps } from "@/types";

export const DoctorGalleryHeader = ({
  title = "گالری تصاویر",
  className,
}: DoctorGalleryHeaderProps) => {
  return (
    <div className={`flex items-center gap-2 ${className ?? ""}`}>
      <LuImage className="w-5 h-5 text-blue-500 shrink-0" />
      <h2 className="text-base sm:text-lg font-bold text-slate-800">
        {title}
      </h2>
    </div>
  );
};


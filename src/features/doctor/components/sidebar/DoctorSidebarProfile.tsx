import Image from "next/image";
import { FaCheck } from "react-icons/fa6";
import type { DoctorSidebarProfileProps } from "@/types";

export const DoctorSidebarProfile = ({
  name,
  specialty,
  medicalCouncilCode,
  imageUrl,
  isVerified = false,
}: DoctorSidebarProfileProps) => {
  return (
    <div className="flex flex-col items-center">
      <div className="w-full relative aspect-[4/3] rounded-2xl overflow-hidden bg-slate-100 shadow-xs border border-slate-100">
        <Image
          src={imageUrl}
          alt={name}
          fill
          priority
          sizes="(max-width: 768px) 100vw, 320px"
          className="object-cover object-top"
        />
        {isVerified && (
          <div className="absolute bottom-2.5 right-2.5 flex items-center justify-center w-6 h-6 rounded-full bg-[#0096a6] text-white shadow-xs border-2 border-white">
            <FaCheck className="w-3 h-3 text-white" />
          </div>
        )}
      </div>

      <h2 className="text-slate-800 font-bold text-base sm:text-lg text-center mt-3 line-clamp-1">
        {name}
      </h2>

      <p className="text-slate-600 text-xs text-center mt-1 font-medium leading-relaxed">
        {specialty}
      </p>

      <p className="text-slate-400 text-xs text-center mt-0.5 font-dana">
        کد نظام پزشکی: {medicalCouncilCode}
      </p>
    </div>
  );
};


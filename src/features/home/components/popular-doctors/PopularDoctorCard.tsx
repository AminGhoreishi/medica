import Image from "next/image";
import Link from "next/link";
import { FaCheck } from "react-icons/fa6";
import { LuClock, LuUser, LuShieldCheck, LuUsers } from "react-icons/lu";
import { toPersianDigits } from "@/utils";
import type { PopularDoctorCardProps } from "@/types";

export const PopularDoctorCard = ({ doctor }: PopularDoctorCardProps) => {
  return (
    <div className="bg-white rounded-3xl p-4 sm:p-5 border border-slate-100 shadow-[0_4px_20px_-4px_rgba(0,0,0,0.05)] hover:shadow-[0_10px_30px_-6px_rgba(0,0,0,0.1)] transition-all duration-300 flex flex-col justify-between group h-full">
      <div>
        <div className="w-full aspect-[4/3] rounded-2xl overflow-hidden relative shadow-xs bg-slate-100 border border-slate-100">
          <Image
            src={doctor.imageUrl}
            alt={doctor.name}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 33vw, 25vw"
            className="object-cover object-top transition-transform duration-300 group-hover:scale-105"
          />
          {doctor.isVerified !== false && (
            <div className="absolute bottom-2.5 right-2.5 flex items-center justify-center w-6 h-6 rounded-full bg-[#0096a6] text-white shadow-xs border-2 border-white">
              <FaCheck className="w-3 h-3 text-white" />
            </div>
          )}
        </div>

        <h3 className="text-slate-800 font-bold text-base sm:text-lg text-center mt-3.5 line-clamp-1">
          {doctor.name}
        </h3>

        <p className="text-slate-500 font-medium text-xs sm:text-sm text-center mt-1">
          {doctor.specialty}
        </p>

        <p className="text-slate-400 text-xs text-center mt-1 font-dana ss02">
          کد نظام پزشکی: {toPersianDigits(doctor.medicalCouncilCode ?? "12345")}
        </p>

        <div className="my-3 border-t border-slate-100" />

        <div className="flex flex-col gap-2 font-dana ss02">
          <div className="flex items-center gap-2 text-xs text-slate-600">
            <LuClock className="w-4 h-4 text-slate-400 shrink-0" />
            <span>{doctor.experience ?? "بیش از ۱۰ سال سابقه"}</span>
          </div>
          <div className="flex items-center gap-2 text-xs text-slate-600">
            <LuUser className="w-4 h-4 text-slate-400 shrink-0" />
            <span>متخصص آنلاین</span>
          </div>
          <div className="flex items-center gap-2 text-xs text-slate-600">
            <LuShieldCheck className="w-4 h-4 text-slate-400 shrink-0" />
            <span>{doctor.satisfactionText ?? "٪۹۸ رضایت بیماران (۱۲۴ نظر)"}</span>
          </div>
          <div className="flex items-center gap-2 text-xs text-slate-600">
            <LuUsers className="w-4 h-4 text-slate-400 shrink-0" />
            <span>{doctor.appointmentsText ?? "تعداد نوبت‌های موفق"}</span>
          </div>
        </div>

        {doctor.services && doctor.services.length > 0 && (
          <>
            <div className="my-3 border-t border-slate-100" />
            <div className="flex flex-col gap-2">
              <h4 className="text-xs sm:text-sm font-bold text-slate-800 text-right">خدمات</h4>
              <div className="flex flex-col gap-1.5 font-dana ss02">
                {doctor.services.map((service) => (
                  <div
                    key={service.id}
                    className="flex items-center justify-between text-xs py-0.5"
                  >
                    <span className="text-slate-600 font-medium">{service.title}</span>
                    <span className="text-slate-800 font-bold">{service.price}</span>
                  </div>
                ))}
              </div>
            </div>
          </>
        )}
      </div>

      <Link
        href={doctor.href}
        className="w-full py-2.5 sm:py-3 px-4 rounded-xl bg-[#0096a6] hover:bg-[#007f8c] active:bg-[#006e7a] text-white font-medium text-xs sm:text-sm transition-all duration-200 text-center shadow-xs hover:shadow-md cursor-pointer block active:scale-[0.99] mt-4"
      >
        رزرو سریع نوبت
      </Link>
    </div>
  );
};

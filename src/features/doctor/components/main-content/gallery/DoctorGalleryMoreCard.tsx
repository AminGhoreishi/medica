import Image from "next/image";
import { toPersianDigits } from "@/utils";
import type { DoctorGalleryMoreCardProps } from "@/types";

export const DoctorGalleryMoreCard = ({
  image,
  remainingCount,
  onOpen,
  className,
}: DoctorGalleryMoreCardProps) => {
  return (
    <button
      type="button"
      onClick={onOpen}
      aria-label={`مشاهده همه تصاویر، ${remainingCount} تصویر دیگر`}
      className={`group relative w-full aspect-[4/3] sm:aspect-square rounded-2xl overflow-hidden bg-slate-900 border border-slate-100 shadow-2xs cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 transition-all ${
        className ?? ""
      }`}
    >
      <Image
        src={image.url}
        alt={image.alt}
        fill
        sizes="(max-width: 640px) 50vw, 20vw"
        className="object-cover blur-[1px] opacity-70 group-hover:scale-105 transition-transform duration-300"
      />
      <div className="absolute inset-0 bg-black/55 backdrop-blur-[2px] flex flex-col items-center justify-center text-white p-2 text-center group-hover:bg-black/65 transition-colors">
        <span className="text-xl sm:text-2xl font-bold font-dana tracking-wider">
          +{toPersianDigits(remainingCount)}
        </span>
        <span className="text-xs sm:text-sm font-medium text-white/90 mt-1">
          مشاهده همه
        </span>
      </div>
    </button>
  );
};


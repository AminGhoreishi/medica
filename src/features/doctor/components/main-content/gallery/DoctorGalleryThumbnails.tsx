import Image from "next/image";
import type { DoctorGalleryThumbnailsProps } from "@/types";

export const DoctorGalleryThumbnails = ({
  images,
  activeIndex,
  onNavigate,
  className,
}: DoctorGalleryThumbnailsProps) => {
  return (
    <div
      className={`flex items-center justify-center gap-2 max-w-xl mx-auto overflow-x-auto py-2 z-10 ${
        className ?? ""
      }`}
      onClick={(e) => e.stopPropagation()}
    >
      {images.map((item, idx) => (
        <button
          key={item.id}
          type="button"
          onClick={() => onNavigate(idx)}
          aria-label={`رفتن به تصویر ${idx + 1}`}
          className={`relative w-14 h-11 rounded-lg overflow-hidden border-2 transition-all shrink-0 cursor-pointer ${
            idx === activeIndex
              ? "border-blue-500 scale-105"
              : "border-transparent opacity-60 hover:opacity-100"
          }`}
        >
          <Image
            src={item.url}
            alt={item.alt}
            fill
            sizes="56px"
            className="object-cover"
          />
        </button>
      ))}
    </div>
  );
};


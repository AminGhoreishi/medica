import Image from "next/image";
import type { DoctorGalleryItemProps } from "@/types";

export const DoctorGalleryItem = ({
  image,
  index,
  onOpen,
  className,
}: DoctorGalleryItemProps) => {
  return (
    <button
      type="button"
      onClick={() => onOpen(index)}
      aria-label={image.alt || `مشاهده تصویر ${index + 1}`}
      className={`group relative w-full aspect-[4/3] sm:aspect-square rounded-2xl overflow-hidden bg-slate-100 border border-slate-100 shadow-2xs cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 transition-all ${
        className ?? ""
      }`}
    >
      <Image
        src={image.url}
        alt={image.alt}
        fill
        sizes="(max-width: 640px) 50vw, 20vw"
        className="object-cover transition-transform duration-300 group-hover:scale-105"
      />
      <div className="absolute inset-0 bg-black/0 group-hover:bg-black/15 transition-colors" />
    </button>
  );
};


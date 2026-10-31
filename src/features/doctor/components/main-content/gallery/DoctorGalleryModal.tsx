"use client";

import { useEffect, useCallback } from "react";
import Image from "next/image";
import { LuX, LuChevronLeft, LuChevronRight } from "react-icons/lu";
import { DoctorGalleryThumbnails } from "./DoctorGalleryThumbnails";
import { toPersianDigits } from "@/utils";
import type { DoctorGalleryModalProps } from "@/types";

export const DoctorGalleryModal = ({
  images,
  activeIndex,
  isOpen,
  onClose,
  onNavigate,
}: DoctorGalleryModalProps) => {
  const currentImage = images[activeIndex];

  const handleNext = useCallback(() => {
    onNavigate((activeIndex + 1) % images.length);
  }, [activeIndex, images.length, onNavigate]);

  const handlePrev = useCallback(() => {
    onNavigate((activeIndex - 1 + images.length) % images.length);
  }, [activeIndex, images.length, onNavigate]);

  useEffect(() => {
    if (!isOpen) {
      return;
    }

    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
      else if (event.key === "ArrowLeft") handleNext();
      else if (event.key === "ArrowRight") handlePrev();
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose, handleNext, handlePrev]);

  if (!isOpen || !currentImage) {
    return null;
  }

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="گالری تصاویر"
      className="fixed inset-0 z-50 bg-black/90 backdrop-blur-sm flex flex-col justify-between p-4 sm:p-6 animate-fadeIn"
      onClick={onClose}
    >
      <div
        className="flex items-center justify-between text-white w-full max-w-5xl mx-auto z-10"
        onClick={(e) => e.stopPropagation()}
      >
        <span className="font-dana text-xs sm:text-sm text-slate-300">
          تصویر {toPersianDigits(activeIndex + 1)} از{" "}
          {toPersianDigits(images.length)}
        </span>
        <button
          type="button"
          onClick={onClose}
          aria-label="بستن گالری"
          className="w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-colors cursor-pointer"
        >
          <LuX className="w-5 h-5" />
        </button>
      </div>

      <div
        className="relative w-full max-w-4xl h-[55vh] sm:h-[65vh] mx-auto flex items-center justify-center my-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <Image
          src={currentImage.url}
          alt={currentImage.alt}
          fill
          priority
          sizes="(max-width: 1024px) 90vw, 896px"
          className="object-contain rounded-2xl select-none"
        />

        <button
          type="button"
          onClick={handlePrev}
          aria-label="تصویر قبلی"
          className="absolute right-2 sm:-right-12 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-black/50 hover:bg-black/75 text-white flex items-center justify-center transition-colors cursor-pointer z-10"
        >
          <LuChevronRight className="w-6 h-6" />
        </button>

        <button
          type="button"
          onClick={handleNext}
          aria-label="تصویر بعدی"
          className="absolute left-2 sm:-left-12 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-black/50 hover:bg-black/75 text-white flex items-center justify-center transition-colors cursor-pointer z-10"
        >
          <LuChevronLeft className="w-6 h-6" />
        </button>
      </div>

      <DoctorGalleryThumbnails
        images={images}
        activeIndex={activeIndex}
        onNavigate={onNavigate}
      />
    </div>
  );
};

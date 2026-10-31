"use client";

import { useState } from "react";
import { DoctorGalleryHeader } from "./DoctorGalleryHeader";
import { DoctorGalleryItem } from "./DoctorGalleryItem";
import { DoctorGalleryMoreCard } from "./DoctorGalleryMoreCard";
import { DoctorGalleryModal } from "./DoctorGalleryModal";
import { DEFAULT_GALLERY_IMAGES } from "../../../constants";
import type { DoctorGalleryProps } from "@/types";

export const DoctorGallery = ({
  images = DEFAULT_GALLERY_IMAGES,
  title = "گالری تصاویر",
  className,
}: DoctorGalleryProps) => {
  const [isModalOpen, setIsModalOpen] = useState<boolean>(false);
  const [activeIndex, setActiveIndex] = useState<number>(0);

  const visibleImages = images.slice(0, 4);
  const moreImage = images[4];
  const remainingCount = Math.max(0, images.length - 4);

  const handleOpen = (index: number) => {
    setActiveIndex(index);
    setIsModalOpen(true);
  };

  const handleClose = () => {
    setIsModalOpen(false);
  };

  return (
    <div className={`flex flex-col gap-3.5 ${className ?? ""}`}>
      <DoctorGalleryHeader title={title} />

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 sm:gap-4">
        {visibleImages.map((image, index) => (
          <DoctorGalleryItem
            key={image.id}
            image={image}
            index={index}
            onOpen={handleOpen}
          />
        ))}

        {moreImage && (
          <DoctorGalleryMoreCard
            image={moreImage}
            remainingCount={remainingCount}
            onOpen={() => handleOpen(4)}
          />
        )}
      </div>

      <DoctorGalleryModal
        images={images}
        activeIndex={activeIndex}
        isOpen={isModalOpen}
        onClose={handleClose}
        onNavigate={setActiveIndex}
      />
    </div>
  );
};


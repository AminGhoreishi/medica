"use client";

import { useCallback, useEffect, useState } from "react";
import useEmblaCarousel from "embla-carousel-react";
import { LuChevronLeft, LuChevronRight } from "react-icons/lu";
import { PopularDoctorCard } from "./PopularDoctorCard";
import type { PopularDoctorsSliderProps } from "@/types";

export const PopularDoctorsSlider = ({ doctors }: PopularDoctorsSliderProps) => {
  const [emblaRef, emblaApi] = useEmblaCarousel({
    direction: "rtl",
    align: "start",
    containScroll: "trimSnaps",
  });

  const [selectedIndex, setSelectedIndex] = useState(0);
  const [scrollSnaps, setScrollSnaps] = useState<readonly number[]>([]);
  const [prevBtnDisabled, setPrevBtnDisabled] = useState(true);
  const [nextBtnDisabled, setNextBtnDisabled] = useState(false);

  const scrollPrev = useCallback(() => {
    if (emblaApi) emblaApi.scrollPrev();
  }, [emblaApi]);

  const scrollNext = useCallback(() => {
    if (emblaApi) emblaApi.scrollNext();
  }, [emblaApi]);

  const scrollTo = useCallback(
    (index: number) => {
      if (emblaApi) emblaApi.scrollTo(index);
    },
    [emblaApi]
  );

  const onSelect = useCallback(() => {
    if (!emblaApi) return;
    setSelectedIndex(emblaApi.selectedScrollSnap());
    setPrevBtnDisabled(!emblaApi.canScrollPrev());
    setNextBtnDisabled(!emblaApi.canScrollNext());
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    queueMicrotask(() => {
      onSelect();
      setScrollSnaps(emblaApi.scrollSnapList());
    });
    emblaApi.on("select", onSelect);
    emblaApi.on("reInit", onSelect);
    return () => {
      emblaApi.off("select", onSelect);
      emblaApi.off("reInit", onSelect);
    };
  }, [emblaApi, onSelect]);

  return (
    <div className="relative w-full">
      <div className="relative px-2 sm:px-4">
        <div className="overflow-hidden" ref={emblaRef}>
          <div className="flex -mr-4 py-2">
            {doctors.map((doctor) => (
              <div
                key={doctor.id}
                className="flex-[0_0_86%] sm:flex-[0_0_48%] md:flex-[0_0_34%] lg:flex-[0_0_26%] xl:flex-[0_0_25%] min-w-0 pr-4"
              >
                <PopularDoctorCard doctor={doctor} />
              </div>
            ))}
          </div>
        </div>

        <button
          type="button"
          onClick={scrollPrev}
          disabled={prevBtnDisabled}
          aria-label="پزشکان قبلی"
          className="absolute -right-2 sm:-right-4 top-1/2 -translate-y-1/2 w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-white shadow-md border border-slate-100 flex items-center justify-center text-slate-600 hover:text-[#0096a6] hover:shadow-lg transition-all duration-200 disabled:opacity-30 disabled:pointer-events-none z-20 cursor-pointer"
        >
          <LuChevronRight className="w-5 h-5" />
        </button>

        <button
          type="button"
          onClick={scrollNext}
          disabled={nextBtnDisabled}
          aria-label="پزشکان بعدی"
          className="absolute -left-2 sm:-left-4 top-1/2 -translate-y-1/2 w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-white shadow-md border border-slate-100 flex items-center justify-center text-slate-600 hover:text-[#0096a6] hover:shadow-lg transition-all duration-200 disabled:opacity-30 disabled:pointer-events-none z-20 cursor-pointer"
        >
          <LuChevronLeft className="w-5 h-5" />
        </button>
      </div>

      <div className="flex items-center justify-center gap-1.5 mt-8">
        {scrollSnaps.map((_, index) => (
          <button
            key={index}
            type="button"
            onClick={() => scrollTo(index)}
            aria-label={`رفتن به اسلاید ${index + 1}`}
            className={`transition-all duration-300 rounded-full h-2 cursor-pointer ${
              index === selectedIndex
                ? "w-7 bg-[#0096a6] shadow-xs"
                : "w-2 bg-slate-300 hover:bg-slate-400"
            }`}
          />
        ))}
      </div>
    </div>
  );
};

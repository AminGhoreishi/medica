"use client";

import { useMemo, useCallback, useTransition } from "react";
import { useRouter, useSearchParams, usePathname } from "next/navigation";
import { SpecialtiesHero } from "../hero/SpecialtiesHero";
import { SpecialtiesSearchInput } from "../search/SpecialtiesSearchInput";
import { SpecialtiesCategoryTabs } from "../categories/SpecialtiesCategoryTabs";
import { SpecialtiesAlphabetFilter } from "../alphabet/SpecialtiesAlphabetFilter";
import { SpecialtiesFeaturedSection } from "../featured/SpecialtiesFeaturedSection";
import { SpecialtiesGrid } from "../grid/SpecialtiesGrid";
import { SpecialtiesFaqSection } from "../faq/SpecialtiesFaqSection";
import { SpecialtiesDoctorCta } from "../cta/SpecialtiesDoctorCta";
import { SpecialtiesSkeleton } from "../skeleton/SpecialtiesSkeleton";
import { useSpecialties } from "../../hooks/useSpecialties";
import {
  SPECIALTY_CATEGORIES,
  SPECIALTIES_LIST,
  PERSIAN_ALPHABET,
  SPECIALTY_FAQS,
} from "../../constants/specialties.constants";
import type { SpecialtyCategoryKey, SpecialtiesContainerProps } from "@/types";

export const SpecialtiesContainer = ({
  initialSpecialties = SPECIALTIES_LIST,
}: SpecialtiesContainerProps) => {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [, startTransition] = useTransition();

  const { specialties, isLoading } = useSpecialties(initialSpecialties);

  const queryParam = searchParams.get("q") ?? "";
  const selectedCategory = (searchParams.get("category") ?? "all") as SpecialtyCategoryKey;
  const selectedLetter = searchParams.get("letter") ?? "همه";

  const updateParam = useCallback(
    (key: string, value: string) => {
      const params = new URLSearchParams(searchParams.toString());
      if (!value || value === "all" || value === "همه") {
        params.delete(key);
      } else {
        params.set(key, value);
      }
      const queryString = params.toString();
      startTransition(() => {
        router.replace(queryString ? `${pathname}?${queryString}` : pathname, {
          scroll: false,
        });
      });
    },
    [searchParams, pathname, router]
  );

  const handleSearchChange = useCallback(
    (value: string) => updateParam("q", value),
    [updateParam]
  );

  const handleCategorySelect = useCallback(
    (category: SpecialtyCategoryKey) => updateParam("category", category),
    [updateParam]
  );

  const handleLetterSelect = useCallback(
    (letter: string) => updateParam("letter", letter),
    [updateParam]
  );

  const handleResetFilters = useCallback(() => {
    startTransition(() => {
      router.replace(pathname, { scroll: false });
    });
  }, [pathname, router]);

  const isDefaultView =
    !queryParam && selectedCategory === "all" && selectedLetter === "همه";

  const popularSpecialties = useMemo(
    () => specialties.filter((item) => item.isPopular),
    [specialties]
  );

  if (isLoading && specialties.length === 0) {
    return <SpecialtiesSkeleton />;
  }

  return (
    <div className="flex flex-col gap-10 lg:gap-14">
      <SpecialtiesHero />

      <div className="flex flex-col gap-5 max-w-4xl mx-auto w-full">
        <SpecialtiesSearchInput
          value={queryParam}
          onChange={handleSearchChange}
        />
        <SpecialtiesCategoryTabs
          categories={SPECIALTY_CATEGORIES}
          selectedCategory={selectedCategory}
          onSelectCategory={handleCategorySelect}
        />
        <SpecialtiesAlphabetFilter
          letters={PERSIAN_ALPHABET}
          selectedLetter={selectedLetter}
          onSelectLetter={handleLetterSelect}
        />
      </div>

      {isDefaultView && (
        <SpecialtiesFeaturedSection specialties={popularSpecialties} />
      )}

      <SpecialtiesGrid
        specialties={specialties}
        onResetFilters={handleResetFilters}
      />

      <SpecialtiesDoctorCta />

      <SpecialtiesFaqSection faqs={SPECIALTY_FAQS} />
    </div>
  );
};

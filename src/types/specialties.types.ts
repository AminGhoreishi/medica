import type { Types } from "mongoose";

export type SpecialtyCategoryKey =
  "all" | "internal" | "neuro" | "family" | "surgery" | "beauty" | "paraclinic";

export interface SpecialtyCategoryItem {
  key: SpecialtyCategoryKey;
  label: string;
  iconName: string;
  description: string;
}

export interface MedicalSpecialtyItem {
  id: string;
  title: string;
  slug: string;
  category: SpecialtyCategoryKey;
  subspecialties: readonly string[];
  doctorCount: string;
  isPopular?: boolean;
  letter: string;
  description: string;
  bgColorClass: string;
  textColorClass: string;
  borderColorClass: string;
  iconName: string;
}

export interface ISpecialty {
  _id?: Types.ObjectId | string;
  title: string;
  slug: string;
  category: SpecialtyCategoryKey;
  description?: string;
  subspecialties: string[];
  iconName?: string;
  imageUrl?: string;
  bgColorClass?: string;
  textColorClass?: string;
  borderColorClass?: string;
  letter: string;
  isPopular?: boolean;
  isActive?: boolean;
  order?: number;
  doctorCount?: number;
  createdAt?: Date;
  updatedAt?: Date;
}

export interface SpecialtyFaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface SpecialtyIconProps {
  iconName: string;
  className?: string;
}

export interface SpecialtiesSearchInputProps {
  value: string;
  onChange: (value: string) => void;
}

export interface SpecialtiesCategoryTabsProps {
  categories: readonly SpecialtyCategoryItem[];
  selectedCategory: SpecialtyCategoryKey;
  onSelectCategory: (category: SpecialtyCategoryKey) => void;
}

export interface SpecialtiesAlphabetFilterProps {
  letters: readonly string[];
  selectedLetter: string;
  onSelectLetter: (letter: string) => void;
}

export interface SpecialtyCardProps {
  specialty: MedicalSpecialtyItem;
}

export interface SpecialtiesGridProps {
  specialties: readonly MedicalSpecialtyItem[];
  onResetFilters: () => void;
}

export interface SpecialtiesFeaturedSectionProps {
  specialties: readonly MedicalSpecialtyItem[];
}

export interface SpecialtiesFaqSectionProps {
  faqs: readonly SpecialtyFaqItem[];
}

export interface SpecialtiesContainerProps {
  initialSpecialties?: readonly MedicalSpecialtyItem[];
}

export interface UseSpecialtiesReturn {
  specialties: readonly MedicalSpecialtyItem[];
  isLoading: boolean;
  error: string | null;
  refresh: () => void;
}

export interface SpecialtiesPageSearchParams {
  q?: string;
  category?: string;
  letter?: string;
}

export interface SpecialtiesPageProps {
  searchParams: Promise<SpecialtiesPageSearchParams>;
}

import type { Types } from "mongoose";

export type DoctorSpecialtyType =
  | "all"
  | "psychology"
  | "neurology"
  | "internal"
  | "pediatrics"
  | "dermatology"
  | "cardiology"
  | "more";

export interface DoctorSpecialtyItem {
  id: string;
  name: string;
  slug: string;
  iconType: DoctorSpecialtyType;
}

export interface DoctorListingItem {
  _id?: string;
  id?: string;
  name: string;
  specialty: string;
  specialtySlug: string;
  rating: string;
  reviewCount: string;
  location: string;
  firstAvailableDate: string;
  imageUrl: string;
  slug: string;
}

export interface IDoctor {
  userId?: Types.ObjectId | string;
  name: string;
  specialty: string;
  specialtySlug: string;
  rating: string;
  ratingValue: number;
  reviewCount: string;
  reviewCountValue: number;
  location: string;
  firstAvailableDate: string;
  imageUrl: string;
  slug: string;
  medicalCouncilCode?: string;
  bioSummary?: string;
  bioFull?: string;
  phone?: string;
  address?: string;
  visitFee?: number;
  galleryImages?: Array<{ id: string; url: string; title?: string }>;
  isVerified?: boolean;
  createdAt?: Date;
  updatedAt?: Date;
}

export interface DoctorsFilterParams {
  q?: string;
  specialty?: string;
  city?: string;
  insurance?: string;
  sort?: string;
  page?: number;
  limit?: number;
}

export interface DoctorsSearchBannerProps {
  className?: string;
  defaultQuery?: string;
}

export interface DoctorCityItem {
  id: string;
  name: string;
  slug: string;
}

export interface DoctorsCitiesFilterProps {
  className?: string;
}

export interface DoctorsSpecialtiesFilterProps {
  className?: string;
}

export interface DoctorsQuickBookingCardProps {
  className?: string;
}

export interface DoctorsSidebarProps {
  className?: string;
}

export interface DoctorsCardProps {
  doctor: DoctorListingItem;
  className?: string;
}

export interface DoctorsListProps {
  className?: string;
  doctors?: readonly DoctorListingItem[];
}

export interface DoctorsContainerProps {
  className?: string;
}

export interface DoctorSortOption {
  label: string;
  value: string;
}

export interface DoctorsSortComboboxProps {
  className?: string;
}

export interface DoctorsApiResponse {
  success: boolean;
  data: DoctorListingItem[];
  total: number;
  page?: number;
  totalPages?: number;
  limit?: number;
}

export interface DoctorsPaginationProps {
  currentPage: number;
  totalPages: number;
  className?: string;
}

export interface DoctorsCardSkeletonProps {
  className?: string;
}

export interface DoctorsEmptyStateProps {
  className?: string;
}

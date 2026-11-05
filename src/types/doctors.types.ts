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
  id: string;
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

export interface DoctorsSearchBannerProps {
  className?: string;
  defaultQuery?: string;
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

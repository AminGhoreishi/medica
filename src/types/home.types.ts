import type { ReactElement } from "react";

export interface HeroFeatureItem {
  id: string;
  title: string;
}

export interface SearchFilterState {
  query: string;
  city: string;
  specialty: string;
  insurance: string;
}

export interface SearchOption {
  label: string;
  value: string;
}

export interface HeroSearchSelectFieldProps {
  value: string;
  placeholder: string;
  options: readonly SearchOption[];
  onChange: (value: string) => void;
}

export interface SpecialtyItem {
  id: string;
  title: string;
  doctorCount: string;
  href: string;
  bgColorClass: string;
  textColorClass: string;
}

export interface SpecialtyDisplayItem extends SpecialtyItem {
  icon: ReactElement;
}

export interface BookingStepItem {
  stepNumber: string;
  title: string;
  description: string;
  badgeColorClass: string;
}

export interface BlogPostItem {
  id: string;
  title: string;
  excerpt: string;
  category: string;
  imageUrl: string;
  href: string;
}

export interface TopDoctorItem {
  id: string;
  name: string;
  specialty: string;
  rating: string;
  reviewCount: string;
  location: string;
  firstAvailableDate: string;
  imageUrl: string;
  href: string;
}

export interface DoctorCardProps {
  doctor: TopDoctorItem;
}

export interface TopDoctorsSliderProps {
  doctors: readonly TopDoctorItem[];
}

export interface PopularDoctorService {
  id: string;
  title: string;
  price: string;
}

export interface PopularDoctorItem {
  id: string;
  name: string;
  specialty: string;
  rating: string;
  location: string;
  imageUrl: string;
  href: string;
  medicalCouncilCode?: string;
  isVerified?: boolean;
  experience?: string;
  reviewCount?: string;
  satisfactionText?: string;
  appointmentsText?: string;
  services?: readonly PopularDoctorService[];
}

export interface PopularDoctorCardProps {
  doctor: PopularDoctorItem;
}

export interface PopularDoctorsSliderProps {
  doctors: readonly PopularDoctorItem[];
}

export interface PopularDoctorsSectionProps {
  doctors?: readonly PopularDoctorItem[];
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface FaqAccordionProps {
  items: readonly FaqItem[];
}

export interface StatItem {
  id: string;
  value: string;
  label: string;
  hasStars?: boolean;
}

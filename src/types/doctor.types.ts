export type DoctorHighlightIconType =
  | "clock"
  | "specialist"
  | "satisfaction"
  | "appointments";

export type DoctorServiceIconType = "psychology" | "child" | "internal";

export type DoctorWorkingDayStatus = "active" | "holiday";

export interface DoctorPageParams {
  slug: string;
}

export interface DoctorPageProps {
  params: Promise<DoctorPageParams>;
}

export interface DoctorContainerProps {
  params: Promise<DoctorPageParams>;
}

export interface DoctorHighlightItem {
  id: string;
  label: string;
  iconType: DoctorHighlightIconType;
}

export interface DoctorServiceItem {
  id: string;
  title: string;
  price: string;
  iconType?: DoctorServiceIconType;
}

export interface DoctorRatingInfo {
  rating: number;
  maxRating?: number;
  reviewsCount: number;
}

export interface DoctorBreadcrumbItem {
  label: string;
  href?: string;
}

export interface DoctorWorkingDayItem {
  id: string;
  day: string;
  hours?: string;
  status: DoctorWorkingDayStatus;
}

export interface SimilarDoctorItem {
  id: string;
  name: string;
  specialty: string;
  rating: number;
  reviewsCount: number;
  imageUrl: string;
  href: string;
}

export interface DoctorProfileData {
  name: string;
  specialty: string;
  subSpecialty?: string;
  medicalCouncilCode: string;
  imageUrl: string;
  isVerified?: boolean;
  highlights: readonly DoctorHighlightItem[];
  services: readonly DoctorServiceItem[];
  bookingHref?: string;
}

export interface DoctorDetailData extends DoctorProfileData {
  slug: string;
  ratingInfo: DoctorRatingInfo;
  bioSummary: string;
  bioFull?: string;
  breadcrumbItems: readonly DoctorBreadcrumbItem[];
  workingDays?: readonly DoctorWorkingDayItem[];
  similarDoctors?: readonly SimilarDoctorItem[];
}

export interface DoctorSidebarProps {
  className?: string;
  doctor?: DoctorProfileData;
}

export interface DoctorSidebarProfileProps {
  name: string;
  specialty: string;
  subSpecialty?: string;
  medicalCouncilCode: string;
  imageUrl: string;
  isVerified?: boolean;
}

export interface DoctorSidebarHighlightsProps {
  highlights: readonly DoctorHighlightItem[];
}

export interface DoctorSidebarServicesProps {
  services: readonly DoctorServiceItem[];
}

export interface DoctorSidebarBookingButtonProps {
  href?: string;
}

export interface DoctorBreadcrumbProps {
  items: readonly DoctorBreadcrumbItem[];
  className?: string;
}

export interface DoctorRatingBadgeProps {
  ratingInfo: DoctorRatingInfo;
  className?: string;
}

export interface DoctorBioSectionProps {
  name: string;
  specialty: string;
  bioSummary: string;
  bioFull?: string;
  className?: string;
}

export interface DoctorServicesHeaderProps {
  title?: string;
  subtitle?: string;
  className?: string;
}

export interface DoctorServiceCardProps {
  service: DoctorServiceItem;
  isSelected: boolean;
  onSelect: (id: string) => void;
}

export interface DoctorServicesSelectorProps {
  services?: readonly DoctorServiceItem[];
  selectedId?: string;
  onSelectService?: (id: string) => void;
  doctorName?: string;
  className?: string;
}

export interface DoctorWorkingHoursCardProps {
  dayItem: DoctorWorkingDayItem;
  className?: string;
}

export interface DoctorWorkingHoursProps {
  workingDays?: readonly DoctorWorkingDayItem[];
  title?: string;
  className?: string;
}

export interface DoctorSimilarCardProps {
  doctor: SimilarDoctorItem;
  className?: string;
}

export interface DoctorSimilarDoctorsProps {
  doctors?: readonly SimilarDoctorItem[];
  title?: string;
  className?: string;
}

export interface DoctorMainContentProps {
  slug?: string;
  className?: string;
  doctor?: DoctorDetailData;
}

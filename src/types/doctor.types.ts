export type DoctorHighlightIconType =
  | "clock"
  | "specialist"
  | "satisfaction"
  | "appointments";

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

export interface DoctorMainContentProps {
  slug?: string;
  className?: string;
}

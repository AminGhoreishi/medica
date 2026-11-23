import type { IDoctorSchedule } from "./doctor-schedule.types";
import type { BookedSlotItem } from "./appointment.types";
import type { DoctorReviewItem } from "./review.types";

export type DoctorHighlightIconType = "clock" | "specialist" | "satisfaction" | "appointments";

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

export interface DoctorGalleryImageItem {
  id: string;
  url: string;
  alt: string;
  title?: string;
}

export interface DoctorProfileData {
  id?: string;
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
  galleryImages?: readonly DoctorGalleryImageItem[];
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
  doctorId?: string;
  name: string;
  specialty: string;
  bioSummary: string;
  bioFull?: string;
  isBookmarked?: boolean;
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

export interface DoctorBookingDayStatus {
  available: boolean;
  isHoliday: boolean;
}

export type DoctorBookingDayState = "available" | "full" | "holiday";

export interface DoctorBookingDayItem {
  date: string;
  dayNumber: number;
  persianDayNumber: string;
  status: DoctorBookingDayState;
}

export interface DoctorBookingTimeSlot {
  id: string;
  time: string;
  isAvailable: boolean;
}

export interface DoctorBookingHeaderProps {
  title?: string;
  subtitle?: string;
  className?: string;
}

export interface DoctorBookingMonthNavProps {
  monthTitle: string;
  onPreviousMonth?: () => void;
  onNextMonth?: () => void;
  canGoPrevious?: boolean;
  canGoNext?: boolean;
  className?: string;
}

export interface DoctorBookingDayCellProps {
  day: DoctorBookingDayItem;
  isSelected: boolean;
  onSelectDay: (date: string) => void;
  className?: string;
}

export interface DoctorBookingDaysGridProps {
  days: readonly DoctorBookingDayItem[];
  selectedDate: string;
  onSelectDay: (date: string) => void;
  className?: string;
}

export interface DoctorBookingLegendItem {
  id: string;
  label: string;
  colorClass: string;
}

export interface DoctorBookingLegendProps {
  items?: readonly DoctorBookingLegendItem[];
  className?: string;
}

export interface DoctorBookingTimeSlotsProps {
  selectedDateTitle: string;
  slots: readonly DoctorBookingTimeSlot[];
  selectedSlotId?: string;
  onSelectSlot: (slotId: string) => void;
  className?: string;
}

export interface DoctorBookingConfirmButtonProps {
  isDisabled?: boolean;
  onConfirm?: () => void;
  className?: string;
}

export interface DoctorBookingMonthData {
  id: string;
  title: string;
  days: readonly DoctorBookingDayItem[];
  slotsMap: Record<string, readonly DoctorBookingTimeSlot[]>;
}

export interface DoctorBookingContainerProps {
  monthTitle?: string;
  days?: readonly DoctorBookingDayItem[];
  months?: readonly DoctorBookingMonthData[];
  schedule?: IDoctorSchedule | null;
  doctorName?: string;
  doctorSlug?: string;
  bookedSlots?: readonly BookedSlotItem[];
  className?: string;
}

export interface DoctorBookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  doctorName?: string;
  doctorSlug?: string;
  selectedDate?: string;
  selectedTime?: string;
}

export interface DoctorBookingModalSummaryProps {
  doctorName?: string;
  selectedDate?: string;
  selectedTime?: string;
}

export interface DoctorBookingModalSuccessProps {
  trackingCode: string;
  doctorName?: string;
  selectedDate?: string;
  selectedTime?: string;
  onClose: () => void;
}

export interface DoctorBookingModalFormProps {
  doctorSlug?: string;
  selectedDate?: string;
  selectedTime?: string;
  onSuccess: (trackingCode: string) => void;
  onCancel: () => void;
}

export interface DoctorGalleryHeaderProps {
  title?: string;
  className?: string;
}

export interface DoctorGalleryItemProps {
  image: DoctorGalleryImageItem;
  index: number;
  onOpen: (index: number) => void;
  className?: string;
}

export interface DoctorGalleryMoreCardProps {
  image: DoctorGalleryImageItem;
  remainingCount: number;
  onOpen: () => void;
  className?: string;
}

export interface DoctorGalleryModalProps {
  images: readonly DoctorGalleryImageItem[];
  activeIndex: number;
  isOpen: boolean;
  onClose: () => void;
  onNavigate: (index: number) => void;
}

export interface DoctorGalleryThumbnailsProps {
  images: readonly DoctorGalleryImageItem[];
  activeIndex: number;
  onNavigate: (index: number) => void;
  className?: string;
}

export interface DoctorGalleryProps {
  images?: readonly DoctorGalleryImageItem[];
  title?: string;
  className?: string;
}

export interface DoctorDetailResult {
  doctor: DoctorDetailData;
  schedule: IDoctorSchedule | null;
  bookedSlots?: readonly BookedSlotItem[];
  isBookmarked?: boolean;
  reviews?: readonly DoctorReviewItem[];
  canReview?: boolean;
  reviewEligibilityMessage?: string;
}

export interface DoctorMainContentProps {
  className?: string;
  doctor: DoctorDetailData;
  schedule?: IDoctorSchedule | null;
  bookedSlots?: readonly BookedSlotItem[];
  isBookmarked?: boolean;
  reviews?: readonly DoctorReviewItem[];
  canReview?: boolean;
  reviewEligibilityMessage?: string;
}

export interface UseDoctorBookingCalendarOptions {
  schedule?: IDoctorSchedule | null;
  bookedSlots?: readonly BookedSlotItem[];
}

export interface UseDoctorBookingCalendarReturn {
  activeMonthTitle: string;
  monthDays: readonly DoctorBookingDayItem[];
  selectedDate: string;
  selectedDateTitle: string;
  currentDaySlots: readonly DoctorBookingTimeSlot[];
  selectedSlotId: string;
  selectedSlot?: DoctorBookingTimeSlot;
  isBookingDisabled: boolean;
  canGoPrevious: boolean;
  handlePreviousMonth: () => void;
  handleNextMonth: () => void;
  handleSelectDay: (date: string) => void;
  handleSelectSlot: (slotId: string) => void;
}

export interface DoctorSidebarContainerProps {
  params: Promise<DoctorPageParams>;
  className?: string;
}

export interface DoctorMainContentContainerProps {
  params: Promise<DoctorPageParams>;
  className?: string;
}

export interface DoctorSidebarSkeletonProps {
  className?: string;
}

export interface DoctorMainContentSkeletonProps {
  className?: string;
}

export interface DoctorBioSkeletonProps {
  className?: string;
}

export interface DoctorWorkingHoursSkeletonProps {
  className?: string;
}

export interface DoctorBookingSkeletonProps {
  className?: string;
}

export interface DoctorSimilarDoctorsSkeletonProps {
  className?: string;
}

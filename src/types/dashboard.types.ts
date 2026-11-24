import type { UseFormRegister, FieldErrors } from "react-hook-form";
import type { BaseComponentProps, BaseEntity } from "./common.types";
import type { DoctorApplicationStatus } from "./doctor-application.types";

export interface DashboardMetric extends BaseEntity {
  label: string;
  value: number | string;
  changeRate?: number;
}

export interface DashboardSummary {
  metrics: DashboardMetric[];
  lastUpdated: string;
}

export type UserDashboardNavId =
  | "overview"
  | "appointments"
  | "favorites"
  | "medical-records"
  | "profile"
  | "support";

export interface UserDashboardNavItem {
  id: UserDashboardNavId;
  label: string;
  href: string;
  badgeCount?: number;
  isActive?: boolean;
  isDanger?: boolean;
}

export type UserDashboardStatVariant = "cyan" | "emerald" | "amber" | "indigo";

export interface UserDashboardStatItem {
  id: string;
  label: string;
  value: string;
  description: string;
  variant: UserDashboardStatVariant;
}

export type UserDashboardAppointmentStatus =
  | "confirmed"
  | "completed"
  | "cancelled"
  | "pending";

export interface UserDashboardAppointmentItem {
  id: string;
  doctorName: string;
  doctorSpecialty: string;
  doctorAvatar: string;
  doctorSlug: string;
  clinicName: string;
  clinicAddress: string;
  jalaliDate: string;
  timeSlot: string;
  trackingCode: string;
  status: UserDashboardAppointmentStatus;
  statusLabel: string;
  serviceType: string;
  fee: number;
}

export interface UserDashboardFavoriteDoctorItem {
  id: string;
  name: string;
  specialty: string;
  avatarUrl: string;
  rating: string;
  location: string;
  nextAvailable: string;
  slug: string;
}

export interface UserDashboardProfileSummary {
  name: string;
  phone: string;
  nationalCode: string;
  avatarUrl?: string;
  isVerified: boolean;
  role?: string;
  hasPendingDoctorApplication?: boolean;
}

export interface UserDashboardSidebarProps extends BaseComponentProps {
  profile: UserDashboardProfileSummary;
  navItems?: readonly UserDashboardNavItem[];
  activeNavId?: UserDashboardNavId;
}

export interface UserDashboardSidebarNavProps extends BaseComponentProps {
  navItems?: readonly UserDashboardNavItem[];
  activeNavId?: UserDashboardNavId;
  onItemClick?: () => void;
}

export interface UserDashboardStatsProps extends BaseComponentProps {
  stats: readonly UserDashboardStatItem[];
}

export interface UserDashboardUpcomingAppointmentProps extends BaseComponentProps {
  appointment: UserDashboardAppointmentItem | null;
}

export interface UserDashboardRecentAppointmentsProps extends BaseComponentProps {
  appointments: readonly UserDashboardAppointmentItem[];
}

export interface UserDashboardFavoriteDoctorsProps extends BaseComponentProps {
  doctors: readonly UserDashboardFavoriteDoctorItem[];
}

export interface UserDashboardData {
  profile: UserDashboardProfileSummary;
  stats: readonly UserDashboardStatItem[];
  upcomingAppointment: UserDashboardAppointmentItem | null;
  recentAppointments: readonly UserDashboardAppointmentItem[];
  favoriteDoctors: readonly UserDashboardFavoriteDoctorItem[];
}

export interface UserDashboardWelcomeBannerProps extends BaseComponentProps {
  userName: string;
}

export interface UserDashboardContainerProps extends BaseComponentProps {
  initialData?: UserDashboardData;
}

export interface UserBookmarksData {
  profile: UserDashboardProfileSummary;
  bookmarks: readonly UserDashboardFavoriteDoctorItem[];
}

export interface UserDashboardBookmarksContainerProps extends BaseComponentProps {
  initialData?: UserBookmarksData;
}

export interface UserDashboardBookmarksHeaderProps extends BaseComponentProps {
  count: number;
}

export interface UserDashboardBookmarksListProps extends BaseComponentProps {
  doctors: readonly UserDashboardFavoriteDoctorItem[];
}

export interface UserDashboardBookmarkCardProps extends BaseComponentProps {
  doctor: UserDashboardFavoriteDoctorItem;
}

export type UserDashboardBookmarksSkeletonProps = BaseComponentProps;

export interface BecomeDoctorFormData {
  medicalCouncilCode: string;
  specialtySlug: string;
  phone: string;
  address: string;
  visitFee: string;
  bioSummary?: string;
}

export type BecomeDoctorInput = BecomeDoctorFormData;

export interface BecomeDoctorResult {
  applicationId?: string;
  doctorSlug?: string;
  status: DoctorApplicationStatus;
}

export interface UserDashboardBecomeDoctorCardProps extends BaseComponentProps {
  userRole?: string;
  hasPendingApplication?: boolean;
}

export interface UserDashboardBecomeDoctorFormProps extends BaseComponentProps {
  userFullName?: string;
}

export interface UserDashboardSpecialtyComboboxProps extends BaseComponentProps {
  value: string;
  onChange: (value: string) => void;
  error?: string;
}

export type UserDashboardAppointmentsFilter =
  | "all"
  | "confirmed"
  | "completed"
  | "cancelled";

export interface UserDashboardAppointmentsContainerProps extends BaseComponentProps {
  initialAppointments?: readonly UserDashboardAppointmentItem[];
}

export interface UserDashboardAppointmentsHeaderProps extends BaseComponentProps {
  count: number;
}

export interface UserDashboardAppointmentsFilterTabsProps extends BaseComponentProps {
  activeFilter: UserDashboardAppointmentsFilter;
  onFilterChange: (filter: UserDashboardAppointmentsFilter) => void;
  counts: Record<UserDashboardAppointmentsFilter, number>;
}

export interface UserDashboardAppointmentCardProps extends BaseComponentProps {
  appointment: UserDashboardAppointmentItem;
  onCancelClick?: (appointment: UserDashboardAppointmentItem) => void;
}

export interface UserDashboardAppointmentCardMetaProps extends BaseComponentProps {
  jalaliDate: string;
  timeSlot: string;
  clinicName: string;
  clinicAddress: string;
  trackingCode: string;
  fee: number;
}

export interface UserDashboardAppointmentsListProps extends BaseComponentProps {
  appointments: readonly UserDashboardAppointmentItem[];
  isLoading?: boolean;
  onCancelClick?: (appointment: UserDashboardAppointmentItem) => void;
}

export type UserDashboardAppointmentsSkeletonProps = BaseComponentProps;

export interface UserDashboardAppointmentsPagination {
  page: number;
  limit: number;
  totalItems: number;
  totalPages: number;
}

export interface UserDashboardAppointmentsCounts {
  all: number;
  confirmed: number;
  completed: number;
  cancelled: number;
}

export interface UserDashboardAppointmentsData {
  items: readonly UserDashboardAppointmentItem[];
  counts: UserDashboardAppointmentsCounts;
  pagination: UserDashboardAppointmentsPagination;
}

export interface UserDashboardAppointmentsPaginationProps extends BaseComponentProps {
  pagination: UserDashboardAppointmentsPagination;
  activeFilter: UserDashboardAppointmentsFilter;
}

export interface UseUserAppointmentsReturn {
  data: UserDashboardAppointmentsData | null;
  isLoading: boolean;
  error: string | null;
  activeFilter: UserDashboardAppointmentsFilter;
  currentPage: number;
  refresh: () => void;
}

export interface UseBecomeDoctorFormReturn {
  register: UseFormRegister<BecomeDoctorFormData>;
  handleSubmit: (e?: React.BaseSyntheticEvent) => Promise<void>;
  errors: FieldErrors<BecomeDoctorFormData>;
  isSubmitting: boolean;
  serverError: string | null;
  successMessage: string | null;
  currentSpecialty: string;
  currentVisitFee: string;
  handleSpecialtyChange: (value: string) => void;
  handleVisitFeeChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
}

export interface UserDashboardBecomeDoctorAlertsProps extends BaseComponentProps {
  serverError: string | null;
  successMessage: string | null;
}

export interface UserDashboardBecomeDoctorFieldsProps extends BaseComponentProps {
  register: UseFormRegister<BecomeDoctorFormData>;
  errors: FieldErrors<BecomeDoctorFormData>;
  currentSpecialty: string;
  currentVisitFee: string;
  onSpecialtyChange: (value: string) => void;
  onVisitFeeChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
}

export interface UserDashboardCancelAppointmentModalProps extends BaseComponentProps {
  appointment: UserDashboardAppointmentItem | null;
  isOpen: boolean;
  onClose: () => void;
  onSuccess: () => void;
}

export interface UserDashboardCancelAppointmentSummaryProps extends BaseComponentProps {
  doctorName: string;
  jalaliDate: string;
  timeSlot: string;
  trackingCode: string;
}

export interface UserDashboardCancelAppointmentReasonFieldProps extends BaseComponentProps {
  reasons: readonly string[];
  selectedReason: string;
  customReason: string;
  onSelectedReasonChange: (reason: string) => void;
  onCustomReasonChange: (custom: string) => void;
}

export type UserDashboardHeaderProps = BaseComponentProps;

export interface UserDashboardMobileNavProps extends BaseComponentProps {
  navItems?: readonly UserDashboardNavItem[];
}

export interface UserProfileData {
  id: string;
  name: string;
  lastName: string;
  phone: string;
  email?: string;
  role: string;
  createdAt?: string;
}

export interface UpdateUserProfileInput {
  name: string;
  lastName: string;
  email?: string;
  currentPassword?: string;
  newPassword?: string;
}

export interface UserProfileFormData {
  name: string;
  lastName: string;
  email?: string;
  currentPassword?: string;
  newPassword?: string;
  confirmNewPassword?: string;
}

export type UserProfileContainerProps = BaseComponentProps;

export interface UserProfileFormProps extends BaseComponentProps {
  initialData: UserProfileData | null;
}

export interface UserProfileHeaderProps extends BaseComponentProps {
  userName: string;
  userRole?: string;
  createdAt?: string;
}

export interface UserProfilePersonalFormProps extends BaseComponentProps {
  register: UseFormRegister<UserProfileFormData>;
  errors: FieldErrors<UserProfileFormData>;
  userPhone: string;
}

export interface UserProfileSecurityFormProps extends BaseComponentProps {
  register: UseFormRegister<UserProfileFormData>;
  errors: FieldErrors<UserProfileFormData>;
}

export type UserProfileSkeletonProps = BaseComponentProps;


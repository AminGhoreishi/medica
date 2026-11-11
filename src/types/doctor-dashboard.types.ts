import type { UseFormRegister, FieldErrors } from "react-hook-form";
import type { BaseComponentProps, WithChildrenProps } from "./common.types";

export type DoctorDashboardNavIconType =
  "appointments" | "schedule" | "financial" | "profile" | "support" | "logout";

export interface DoctorDashboardNavItem {
  id: string;
  label: string;
  href: string;
  iconName: DoctorDashboardNavIconType;
  isActive?: boolean;
  isDanger?: boolean;
}

export interface DoctorDashboardSupportInfo {
  title: string;
  workingHoursText: string;
  buttonText: string;
  phoneNumber?: string;
}

export interface DoctorDashboardSidebarProps extends BaseComponentProps {
  navItems?: readonly DoctorDashboardNavItem[];
  supportInfo?: DoctorDashboardSupportInfo;
}

export interface DoctorDashboardSidebarNavProps extends BaseComponentProps {
  items: readonly DoctorDashboardNavItem[];
  onItemClick?: (item: DoctorDashboardNavItem) => void;
}

export interface DoctorDashboardSidebarItemProps {
  item: DoctorDashboardNavItem;
  isActive: boolean;
  onClick?: () => void;
}

export interface DoctorDashboardSupportCardProps extends BaseComponentProps {
  supportInfo: DoctorDashboardSupportInfo;
}

export type DoctorDashboardHeaderNavIconType = "home" | "support" | "settings" | "guide";

export interface DoctorDashboardHeaderNavItem {
  id: string;
  label: string;
  href: string;
  iconName: DoctorDashboardHeaderNavIconType;
  isActive?: boolean;
}

export interface DoctorDashboardSessionUserParam {
  id?: string;
  name?: string | null;
  email?: string | null;
  image?: string | null;
}

export interface DoctorDashboardUser {
  name: string;
  title?: string;
  avatarUrl: string;
  unreadNotificationsCount?: number;
}

export interface DoctorDashboardHeaderContainerProps extends BaseComponentProps {
  navItems?: readonly DoctorDashboardHeaderNavItem[];
}

export interface DoctorDashboardHeaderNavProps extends BaseComponentProps {
  items: readonly DoctorDashboardHeaderNavItem[];
}

export type DoctorDashboardHeaderActionsProps = BaseComponentProps;

export interface DoctorDashboardProfileMenuProps extends BaseComponentProps {
  user: DoctorDashboardUser;
}

export interface DoctorDashboardNotificationBellProps extends BaseComponentProps {
  count?: number;
  onClick?: () => void;
}

export interface DoctorDashboardContainerProps extends WithChildrenProps {
  className?: string;
}

export interface DoctorDashboardMobileNavProps extends BaseComponentProps {
  isOpen: boolean;
  onClose: () => void;
  headerNavItems?: readonly DoctorDashboardHeaderNavItem[];
  sidebarNavItems?: readonly DoctorDashboardNavItem[];
  supportInfo?: DoctorDashboardSupportInfo;
}

export interface DoctorDashboardProfileBannerData {
  name: string;
  specialty: string;
  isVerified?: boolean;
  rating: number;
  reviewsCount: number;
  profileSlug: string;
  avatarUrl: string;
  isAcceptingAppointments?: boolean;
}

export interface DoctorDashboardProfileBannerProps extends BaseComponentProps {
  doctor?: DoctorDashboardProfileBannerData;
  onToggleAcceptingAppointments?: (status: boolean) => void;
}

export interface DoctorDashboardAppointmentToggleProps extends BaseComponentProps {
  isAccepting: boolean;
  onToggle: (status: boolean) => void;
}

export interface DoctorDashboardProfileInfoProps extends BaseComponentProps {
  name: string;
  specialty: string;
  isVerified?: boolean;
  rating: number;
  reviewsCount: number;
  profileSlug: string;
}

export type DoctorDashboardFinancialStatTheme = "blue" | "emerald" | "amber" | "purple";

export interface DoctorDashboardFinancialStatItem {
  id: string;
  title: string;
  value: string;
  unit?: string;
  subtitle?: string;
  actionLabel?: string;
  theme: DoctorDashboardFinancialStatTheme;
}

export interface DoctorDashboardFinancialStatsProps extends BaseComponentProps {
  stats?: readonly DoctorDashboardFinancialStatItem[];
  onRequestSettlement?: () => void;
}

export interface DoctorDashboardFinancialStatCardProps extends BaseComponentProps {
  item: DoctorDashboardFinancialStatItem;
  onActionClick?: (item: DoctorDashboardFinancialStatItem) => void;
}

export type DoctorAppointmentStatus =
  "pending" | "confirmed" | "completed" | "cancelled" | "cancel-request" | "no-show";

export type DoctorAppointmentTimeRange = "all" | "today" | "week";

export interface DoctorAppointmentItem {
  id: string;
  patientName: string;
  serviceType: string;
  avatarUrl?: string;
  capacity?: number;
  nationalCode?: string;
  date: string;
  time: string;
  phone: string;
  status: DoctorAppointmentStatus;
  trackingCode: string;
  notes?: string;
  fee?: number;
}

export interface DoctorAppointmentStatusTab {
  id: DoctorAppointmentStatus | "all";
  label: string;
  count: number;
}

export interface DoctorAppointmentCardProps extends BaseComponentProps {
  appointment: DoctorAppointmentItem;
  onStatusChange?: (id: string, newStatus: DoctorAppointmentStatus) => void;
  onOpenDetail?: (appointment: DoctorAppointmentItem) => void;
}

export interface DoctorAppointmentCardActionsProps extends BaseComponentProps {
  appointment: DoctorAppointmentItem;
  onStatusChange?: (id: string, newStatus: DoctorAppointmentStatus) => void;
  onOpenDetail?: (appointment: DoctorAppointmentItem) => void;
}

export interface DoctorAppointmentStatusBadgeProps extends BaseComponentProps {
  status: DoctorAppointmentStatus;
}

export interface DoctorAppointmentCardInfoProps extends BaseComponentProps {
  date: string;
  time: string;
  phone: string;
  nationalCode?: string;
  capacity?: number;
}

export interface DoctorAppointmentsListProps extends BaseComponentProps {
  appointments: readonly DoctorAppointmentItem[];
  onStatusChange?: (id: string, newStatus: DoctorAppointmentStatus) => void;
  onOpenDetail?: (appointment: DoctorAppointmentItem) => void;
}

export interface DoctorAppointmentDetailModalProps {
  appointment: DoctorAppointmentItem | null;
  isOpen: boolean;
  onClose: () => void;
  onStatusChange?: (id: string, newStatus: DoctorAppointmentStatus) => void;
}

export interface DoctorAppointmentDetailInfoProps extends BaseComponentProps {
  appointment: DoctorAppointmentItem;
}

export interface DoctorAppointmentsPaginationProps extends BaseComponentProps {
  currentPage: number;
  totalPages: number;
  totalResults: number;
  resultsPerPage: number;
}

export interface DoctorAppointmentsSectionProps extends BaseComponentProps {
  searchParams?: Promise<DoctorDashboardPageSearchParams>;
  activeStatus?: string;
  activeTimeRange?: DoctorAppointmentTimeRange;
  currentPage?: string;
  searchQuery?: string;
  initialData?: DoctorAppointmentsResult;
}

export interface DoctorDashboardPageSearchParams {
  date?: string;
  status?: string;
  timeRange?: string;
  page?: string;
  search?: string;
}

export interface DoctorProfileGalleryItem {
  id: string;
  url: string;
  title?: string;
}

export interface DoctorProfileFormData {
  bioSummary: string;
  bioFull: string;
  phone: string;
  address: string;
  visitFee: number;
  galleryImages: readonly DoctorProfileGalleryItem[];
}

export interface DoctorProfileHeaderProps extends BaseComponentProps {
  isSaving?: boolean;
  onSave?: () => void;
}

export interface DoctorProfileBioFormProps extends BaseComponentProps {
  bioSummary: string;
  bioFull: string;
  onChange: (field: "bioSummary" | "bioFull", value: string) => void;
}

export interface DoctorProfileOfficeFormProps extends BaseComponentProps {
  phone: string;
  address: string;
  visitFee: number;
  onChange: (field: "phone" | "address" | "visitFee", value: string | number) => void;
}

export interface DoctorProfileGalleryManagerProps extends BaseComponentProps {
  images: readonly DoctorProfileGalleryItem[];
  onAddImage: (url: string, title?: string) => void;
  onRemoveImage: (id: string) => void;
}

export interface DoctorProfileFormContainerProps extends BaseComponentProps {
  initialData?: Partial<DoctorProfileFormData>;
}

export interface DoctorAppointmentDailyStats {
  totalToday: number;
  completedToday: number;
  pendingToday: number;
  cancelledToday: number;
}

export interface DoctorAppointmentsPageHeaderProps extends BaseComponentProps {
  onOpenNewAppointmentModal?: () => void;
  onPrintList?: () => void;
}

export type DoctorAppointmentsPageHeaderContainerProps = BaseComponentProps;

export interface DoctorAppointmentsStatsBarProps extends BaseComponentProps {
  stats?: DoctorAppointmentDailyStats;
}

export type DoctorAppointmentsStatsContainerProps = BaseComponentProps;

export interface DoctorAppointmentsDateNavProps extends BaseComponentProps {
  currentDateStr: string;
  currentDateText: string;
}

export interface DoctorAppointmentsDateNavContainerProps extends BaseComponentProps {
  searchParams?: Promise<DoctorDashboardPageSearchParams>;
}

export interface DoctorNewAppointmentModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess?: () => void;
}

export interface DoctorNewAppointmentFormData {
  patientName: string;
  patientPhone: string;
  nationalCode?: string;
  timeSlot: string;
  serviceType: string;
  notes?: string;
}

export interface DoctorNewAppointmentFormFieldsProps extends BaseComponentProps {
  register: UseFormRegister<DoctorNewAppointmentFormData>;
  errors: FieldErrors<DoctorNewAppointmentFormData>;
}

export interface DoctorAppointmentsManagementContainerProps extends BaseComponentProps {
  searchParams?: Promise<DoctorDashboardPageSearchParams>;
}

export interface DoctorAppointmentsFilterParams {
  date?: string;
  timeRange?: string;
  status?: string;
  search?: string;
  page?: string;
}

export interface DoctorAppointmentsResult {
  appointments: readonly DoctorAppointmentItem[];
  tabs: readonly DoctorAppointmentStatusTab[];
  stats: DoctorAppointmentDailyStats;
  totalPages: number;
  totalResults: number;
  currentPage: number;
  activeDateStr: string;
  activeDateText: string;
}

export interface UpdateAppointmentStatusInput {
  appointmentId: string;
  status: DoctorAppointmentStatus;
}

export interface CreateManualAppointmentInput {
  patientName: string;
  patientPhone: string;
  nationalCode?: string;
  jalaliDate: string;
  timeSlot: string;
  serviceType: string;
  notes?: string;
}

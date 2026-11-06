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

export interface DoctorDashboardUser {
  name: string;
  title?: string;
  avatarUrl: string;
  unreadNotificationsCount?: number;
}

export interface DoctorDashboardHeaderProps extends BaseComponentProps {
  user?: DoctorDashboardUser;
  navItems?: readonly DoctorDashboardHeaderNavItem[];
}

export interface DoctorDashboardHeaderContainerProps extends BaseComponentProps {
  user?: DoctorDashboardUser;
  navItems?: readonly DoctorDashboardHeaderNavItem[];
}

export interface DoctorDashboardHeaderNavProps extends BaseComponentProps {
  items: readonly DoctorDashboardHeaderNavItem[];
}

export interface DoctorDashboardHeaderActionsProps extends BaseComponentProps {
  user: DoctorDashboardUser;
}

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
  "pending" | "confirmed" | "cancelled" | "cancel-request" | "no-show";

export interface DoctorAppointmentItem {
  id: string;
  patientName: string;
  serviceType: string;
  avatarUrl?: string;
  capacity: number;
  date: string;
  time: string;
  phone: string;
  status: DoctorAppointmentStatus;
  trackingCode: string;
}

export interface DoctorAppointmentStatusTab {
  id: DoctorAppointmentStatus | "all";
  label: string;
  count: number;
}

export interface DoctorAppointmentCardProps extends BaseComponentProps {
  appointment: DoctorAppointmentItem;
}

export interface DoctorAppointmentCardActionsProps extends BaseComponentProps {
  appointmentId: string;
  status: DoctorAppointmentStatus;
}

export interface DoctorAppointmentStatusBadgeProps extends BaseComponentProps {
  status: DoctorAppointmentStatus;
}

export interface DoctorAppointmentCardInfoProps extends BaseComponentProps {
  capacity: number;
  date: string;
  time: string;
  phone: string;
}

export interface DoctorAppointmentsFilterBarProps extends BaseComponentProps {
  tabs: readonly DoctorAppointmentStatusTab[];
  activeStatus: string;
  searchQuery: string;
}

export interface DoctorAppointmentsListProps extends BaseComponentProps {
  appointments: readonly DoctorAppointmentItem[];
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
  currentPage?: string;
  searchQuery?: string;
}

export interface DoctorDashboardPageSearchParams {
  status?: string;
  page?: string;
  search?: string;
}

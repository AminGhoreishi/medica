import type { BaseComponentProps } from "./common.types";
import type { DoctorApplicationStatus } from "./doctor-application.types";
import type { UserRole } from "./auth.types";
import type {
  AppointmentPaymentStatus,
  AppointmentStatus,
} from "./appointment.types";

export type AdminNavId =
  | "overview"
  | "doctor-applications"
  | "doctors"
  | "users"
  | "appointments";

export interface AdminNavItem {
  id: AdminNavId;
  label: string;
  href: string;
  badgeCount?: number;
}

export interface AdminProfileSummary {
  name: string;
  email?: string;
  role: string;
  avatarUrl?: string;
}

export interface AdminSidebarProps extends BaseComponentProps {
  profile?: AdminProfileSummary;
  navItems?: readonly AdminNavItem[];
}

export interface AdminSidebarNavProps extends BaseComponentProps {
  navItems?: readonly AdminNavItem[];
  onItemClick?: () => void;
}

export type AdminDoctorApplicationsFilterStatus =
  | "all"
  | "pending"
  | "approved"
  | "rejected";

export interface AdminDoctorApplicationItem {
  id: string;
  userId: string;
  fullName: string;
  medicalCouncilCode: string;
  specialty: string;
  specialtySlug: string;
  phone: string;
  address: string;
  visitFee: number;
  bioSummary?: string;
  status: DoctorApplicationStatus;
  rejectionReason?: string;
  createdAt: string;
}

export interface AdminDoctorApplicationsCounts {
  all: number;
  pending: number;
  approved: number;
  rejected: number;
}

export interface AdminDoctorApplicationsPagination {
  page: number;
  limit: number;
  totalItems: number;
  totalPages: number;
}

export interface AdminDoctorApplicationsData {
  items: readonly AdminDoctorApplicationItem[];
  counts: AdminDoctorApplicationsCounts;
  pagination: AdminDoctorApplicationsPagination;
}

export type AdminDoctorApplicationsContainerProps = BaseComponentProps;

export interface AdminDoctorApplicationsFilterTabsProps extends BaseComponentProps {
  activeFilter: AdminDoctorApplicationsFilterStatus;
  counts: AdminDoctorApplicationsCounts;
}

export interface AdminDoctorApplicationsPaginationProps extends BaseComponentProps {
  pagination: AdminDoctorApplicationsPagination;
  activeFilter: AdminDoctorApplicationsFilterStatus;
}

export interface AdminDoctorApplicationCardProps extends BaseComponentProps {
  application: AdminDoctorApplicationItem;
  onActionSuccess?: () => void;
}

export interface AdminDoctorApplicationDetailsProps extends BaseComponentProps {
  application: AdminDoctorApplicationItem;
}

export interface AdminDoctorApplicationActionsProps extends BaseComponentProps {
  applicationId: string;
  onSuccess?: () => void;
}

export type AdminDoctorApplicationCardSkeletonProps = BaseComponentProps;

export type AdminDoctorApplicationsSkeletonProps = BaseComponentProps;

export interface UseAdminDoctorApplicationsReturn {
  data: AdminDoctorApplicationsData | null;
  isLoading: boolean;
  error: string | null;
  activeFilter: AdminDoctorApplicationsFilterStatus;
  refresh: () => void;
}

export interface AdminDoctorApplicationsPageSearchParams {
  status?: string;
  page?: string;
}

export interface AdminDoctorApplicationsPageProps {
  searchParams: Promise<AdminDoctorApplicationsPageSearchParams>;
}

export type AdminDoctorsFilterStatus = "all" | "verified" | "unverified";

export interface AdminDoctorItem {
  id: string;
  userId?: string;
  name: string;
  specialty: string;
  specialtySlug: string;
  medicalCouncilCode?: string;
  phone?: string;
  location: string;
  address?: string;
  visitFee: number;
  rating: string;
  ratingValue: number;
  reviewCount: string;
  reviewCountValue: number;
  imageUrl: string;
  slug: string;
  isVerified: boolean;
  createdAt?: string;
}

export interface AdminDoctorsCounts {
  all: number;
  verified: number;
  unverified: number;
}

export interface AdminDoctorsPagination {
  page: number;
  limit: number;
  totalItems: number;
  totalPages: number;
}

export interface AdminDoctorsData {
  items: readonly AdminDoctorItem[];
  counts: AdminDoctorsCounts;
  pagination: AdminDoctorsPagination;
}

export type AdminDoctorsContainerProps = BaseComponentProps;

export interface AdminDoctorsFilterTabsProps extends BaseComponentProps {
  activeFilter: AdminDoctorsFilterStatus;
  counts: AdminDoctorsCounts;
}

export interface AdminDoctorsTabItem {
  id: AdminDoctorsFilterStatus;
  label: string;
  count: number;
}

export interface AdminDoctorsPaginationProps extends BaseComponentProps {
  pagination: AdminDoctorsPagination;
  activeFilter: AdminDoctorsFilterStatus;
}

export interface AdminDoctorCardProps extends BaseComponentProps {
  doctor: AdminDoctorItem;
  onActionSuccess?: () => void;
}

export interface AdminDoctorDetailsProps extends BaseComponentProps {
  doctor: AdminDoctorItem;
}

export interface AdminDoctorActionsProps extends BaseComponentProps {
  doctorId: string;
  isVerified: boolean;
  doctorSlug: string;
  onSuccess?: () => void;
}

export type AdminDoctorCardSkeletonProps = BaseComponentProps;

export type AdminDoctorsSkeletonProps = BaseComponentProps;

export interface UseAdminDoctorsReturn {
  data: AdminDoctorsData | null;
  isLoading: boolean;
  error: string | null;
  activeFilter: AdminDoctorsFilterStatus;
  refresh: () => void;
}

export interface AdminDoctorsPageSearchParams {
  status?: string;
  page?: string;
}

export interface AdminDoctorsPageProps {
  searchParams: Promise<AdminDoctorsPageSearchParams>;
}

export type AdminHeaderProps = BaseComponentProps;

export interface AdminMobileNavProps extends BaseComponentProps {
  navItems?: readonly AdminNavItem[];
}

export type AdminUsersFilterRole = "all" | "user" | "doctor" | "admin";

export interface AdminUserItem {
  id: string;
  name: string;
  lastName: string;
  phone: string;
  email?: string;
  role: UserRole;
  createdAt?: string;
}

export interface AdminUsersCounts {
  all: number;
  user: number;
  doctor: number;
  admin: number;
}

export interface AdminUsersPagination {
  page: number;
  limit: number;
  totalItems: number;
  totalPages: number;
}

export interface AdminUserData {
  items: readonly AdminUserItem[];
  counts: AdminUsersCounts;
  pagination: AdminUsersPagination;
}

export type AdminUsersContainerProps = BaseComponentProps;

export interface AdminUsersFilterTabsProps extends BaseComponentProps {
  activeFilter: AdminUsersFilterRole;
  counts: AdminUsersCounts;
}

export interface AdminUsersTabItem {
  id: AdminUsersFilterRole;
  label: string;
  count: number;
}

export interface AdminUsersPaginationProps extends BaseComponentProps {
  pagination: AdminUsersPagination;
  activeFilter: AdminUsersFilterRole;
}

export interface AdminUserCardProps extends BaseComponentProps {
  user: AdminUserItem;
  currentAdminId?: string;
  onActionSuccess?: () => void;
}

export interface AdminUserDetailsProps extends BaseComponentProps {
  user: AdminUserItem;
}

export interface AdminUserActionsProps extends BaseComponentProps {
  userId: string;
  currentRole: UserRole;
  isSelf?: boolean;
  onSuccess?: () => void;
}

export type AdminUserCardSkeletonProps = BaseComponentProps;

export type AdminUsersSkeletonProps = BaseComponentProps;

export interface UseAdminUsersReturn {
  data: AdminUserData | null;
  isLoading: boolean;
  error: string | null;
  activeFilter: AdminUsersFilterRole;
  refresh: () => void;
}

export interface AdminUsersPageSearchParams {
  role?: string;
  page?: string;
}

export interface AdminUsersPageProps {
  searchParams: Promise<AdminUsersPageSearchParams>;
}

export interface UpdateUserRoleInput {
  userId: string;
  role: UserRole;
}

export interface AdminUserDeleteButtonProps extends BaseComponentProps {
  userId: string;
  userName: string;
  isSelf?: boolean;
  onSuccess?: () => void;
}

export interface AdminOverviewCounts {
  usersCount: number;
  doctorsCount: number;
  verifiedDoctorsCount: number;
  appointmentsCount: number;
  pendingAppointmentsCount: number;
  confirmedAppointmentsCount: number;
  completedAppointmentsCount: number;
  cancelledAppointmentsCount: number;
  pendingDoctorApplicationsCount: number;
}

export interface AdminOverviewRecentApplication {
  id: string;
  fullName: string;
  specialty: string;
  medicalCouncilCode: string;
  status: DoctorApplicationStatus;
  createdAt: string;
}

export interface AdminOverviewRecentAppointment {
  id: string;
  patientName: string;
  doctorName: string;
  jalaliDate: string;
  timeSlot: string;
  status: AppointmentStatus;
  trackingCode: string;
}

export interface AdminOverviewData {
  counts: AdminOverviewCounts;
  recentApplications: readonly AdminOverviewRecentApplication[];
  recentAppointments: readonly AdminOverviewRecentAppointment[];
}

export type AdminOverviewContainerProps = BaseComponentProps;

export interface AdminOverviewStatsGridProps extends BaseComponentProps {
  counts: AdminOverviewCounts;
}

export interface AdminOverviewRecentApplicationsProps extends BaseComponentProps {
  applications: readonly AdminOverviewRecentApplication[];
}

export interface AdminOverviewRecentAppointmentsProps extends BaseComponentProps {
  appointments: readonly AdminOverviewRecentAppointment[];
}

export type AdminOverviewQuickActionsProps = BaseComponentProps;

export type AdminOverviewSkeletonProps = BaseComponentProps;

export type AdminAppointmentsFilterStatus =
  | "all"
  | "pending"
  | "confirmed"
  | "completed"
  | "cancelled";

export interface AdminAppointmentItem {
  id: string;
  patientName: string;
  patientPhone: string;
  doctorName: string;
  doctorSpecialty: string;
  doctorSlug?: string;
  jalaliDate: string;
  timeSlot: string;
  serviceType: string;
  trackingCode: string;
  fee: number;
  paymentStatus: AppointmentPaymentStatus;
  status: AppointmentStatus;
  createdAt: string;
}

export interface AdminAppointmentsCounts {
  all: number;
  pending: number;
  confirmed: number;
  completed: number;
  cancelled: number;
}

export interface AdminAppointmentsPagination {
  page: number;
  limit: number;
  totalItems: number;
  totalPages: number;
}

export interface AdminAppointmentsData {
  items: readonly AdminAppointmentItem[];
  counts: AdminAppointmentsCounts;
  pagination: AdminAppointmentsPagination;
}

export type AdminAppointmentsContainerProps = BaseComponentProps;

export interface AdminAppointmentsFilterTabsProps extends BaseComponentProps {
  activeFilter: AdminAppointmentsFilterStatus;
  counts: AdminAppointmentsCounts;
}

export interface AdminAppointmentsTabItem {
  id: AdminAppointmentsFilterStatus;
  label: string;
  count: number;
}

export interface AdminAppointmentsPaginationProps extends BaseComponentProps {
  pagination: AdminAppointmentsPagination;
  activeFilter: AdminAppointmentsFilterStatus;
}

export interface AdminAppointmentCardProps extends BaseComponentProps {
  appointment: AdminAppointmentItem;
  onActionSuccess?: () => void;
}

export interface AdminAppointmentActionsProps extends BaseComponentProps {
  appointmentId: string;
  status: AppointmentStatus;
  onSuccess?: () => void;
}

export type AdminAppointmentCardSkeletonProps = BaseComponentProps;

export type AdminAppointmentsSkeletonProps = BaseComponentProps;

export interface UseAdminAppointmentsReturn {
  data: AdminAppointmentsData | null;
  isLoading: boolean;
  error: string | null;
  activeFilter: AdminAppointmentsFilterStatus;
  refresh: () => void;
}

export interface UpdateAdminAppointmentStatusInput {
  appointmentId: string;
  status: "confirmed" | "completed" | "cancelled";
}






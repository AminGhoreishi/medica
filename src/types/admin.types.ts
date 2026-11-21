import type { BaseComponentProps } from "./common.types";
import type { DoctorApplicationStatus } from "./doctor-application.types";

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
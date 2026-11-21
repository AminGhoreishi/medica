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


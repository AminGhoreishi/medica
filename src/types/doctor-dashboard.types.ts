import type { BaseComponentProps } from "./common.types";

export type DoctorDashboardNavIconType =
  "appointments" | "financial" | "profile" | "support" | "logout";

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

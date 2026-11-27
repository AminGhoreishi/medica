import { getUserProfileSummary } from "../../../services";
import { UserDashboardSidebar } from "./UserDashboardSidebar";
import type { BaseComponentProps } from "@/types";

export const UserDashboardSidebarContainer = async ({
  className,
}: BaseComponentProps) => {
  const profile = await getUserProfileSummary();

  return <UserDashboardSidebar profile={profile} className={className} />;
};

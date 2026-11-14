import { getUserDashboardData } from "../services";
import { UserDashboardFavoriteDoctors } from "./UserDashboardFavoriteDoctors";
import { UserDashboardHealthAlert } from "./UserDashboardHealthAlert";
import { UserDashboardRecentAppointments } from "./UserDashboardRecentAppointments";
import { UserDashboardSidebar } from "./UserDashboardSidebar";
import { UserDashboardStats } from "./UserDashboardStats";
import { UserDashboardUpcomingAppointment } from "./UserDashboardUpcomingAppointment";
import { UserDashboardWelcomeBanner } from "./UserDashboardWelcomeBanner";
import { DEFAULT_USER_DASHBOARD_NAV_ITEMS } from "../constants";
import type { UserDashboardContainerProps } from "@/types";

export const UserDashboardContainer = async ({
  initialData,
  className,
}: UserDashboardContainerProps) => {
  const dashboardData = initialData ?? (await getUserDashboardData());
  const { profile, stats, upcomingAppointment, recentAppointments, favoriteDoctors } =
    dashboardData;

  return (
    <div className={`container mx-auto max-w-7xl font-dana ${className ?? ""}`}>
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-4 xl:col-span-3 lg:sticky lg:top-24">
          <UserDashboardSidebar
            profile={profile}
            navItems={DEFAULT_USER_DASHBOARD_NAV_ITEMS}
            activeNavId="overview"
          />
        </div>

        <div className="lg:col-span-8 xl:col-span-9 flex flex-col gap-6">
          <UserDashboardWelcomeBanner userName={profile.name} />

          <UserDashboardHealthAlert />

          <UserDashboardStats stats={stats} />

          <UserDashboardUpcomingAppointment appointment={upcomingAppointment} />

          <UserDashboardRecentAppointments appointments={recentAppointments} />

          <UserDashboardFavoriteDoctors doctors={favoriteDoctors} />
        </div>
      </div>
    </div>
  );
};

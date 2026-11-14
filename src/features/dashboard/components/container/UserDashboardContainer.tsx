import { getUserDashboardData } from "../../services";
import {
  UserDashboardFavoriteDoctors,
  UserDashboardHealthAlert,
  UserDashboardRecentAppointments,
  UserDashboardStats,
  UserDashboardUpcomingAppointment,
  UserDashboardWelcomeBanner,
} from "../overview";
import type { UserDashboardContainerProps } from "@/types";

export const UserDashboardContainer = async ({
  initialData,
  className,
}: UserDashboardContainerProps) => {
  const dashboardData = initialData ?? (await getUserDashboardData());
  const { profile, stats, upcomingAppointment, recentAppointments, favoriteDoctors } =
    dashboardData;

  return (
    <div className={`flex flex-col gap-6 ${className ?? ""}`}>
      <UserDashboardWelcomeBanner userName={profile.name} />
      <UserDashboardHealthAlert />
      <UserDashboardStats stats={stats} />
      <UserDashboardUpcomingAppointment appointment={upcomingAppointment} />
      <UserDashboardRecentAppointments appointments={recentAppointments} />
      <UserDashboardFavoriteDoctors doctors={favoriteDoctors} />
    </div>
  );
};

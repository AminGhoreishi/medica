import { DoctorDashboardNotificationBell } from "./DoctorDashboardNotificationBell";
import { DoctorDashboardProfileMenu } from "./DoctorDashboardProfileMenu";
import type { DoctorDashboardHeaderActionsProps } from "@/types";

export const DoctorDashboardHeaderActions = ({
  user,
  className,
}: DoctorDashboardHeaderActionsProps) => {
  return (
    <div className={`flex items-center gap-3 sm:gap-4 ${className ?? ""}`} dir="ltr">
      <DoctorDashboardProfileMenu user={user} />
      <div className="h-6 w-px bg-slate-200" aria-hidden="true" />
      <DoctorDashboardNotificationBell count={user.unreadNotificationsCount} />
    </div>
  );
};

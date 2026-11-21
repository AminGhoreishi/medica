import { LuCircleAlert, LuCircleCheck } from "react-icons/lu";
import type { UserDashboardBecomeDoctorAlertsProps } from "@/types";

export const UserDashboardBecomeDoctorAlerts = ({
  serverError,
  successMessage,
}: UserDashboardBecomeDoctorAlertsProps) => {
  if (serverError) {
    return (
      <div className="mb-6 flex items-center gap-2 p-3.5 rounded-2xl bg-rose-50 border border-rose-200 text-rose-800 text-xs sm:text-sm font-medium">
        <LuCircleAlert className="size-5 text-rose-600 shrink-0" />
        <span>{serverError}</span>
      </div>
    );
  }

  if (successMessage) {
    return (
      <div className="mb-6 flex items-center gap-2 p-3.5 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs sm:text-sm font-medium">
        <LuCircleCheck className="size-5 text-emerald-600 shrink-0" />
        <span>{successMessage}</span>
      </div>
    );
  }

  return null;
};
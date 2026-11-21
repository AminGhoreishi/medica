"use client";

import { useRouter } from "next/navigation";
import { UserDashboardAppointmentsHeader } from "./UserDashboardAppointmentsHeader";
import { UserDashboardAppointmentsFilterTabs } from "./UserDashboardAppointmentsFilterTabs";
import { UserDashboardAppointmentsList } from "./UserDashboardAppointmentsList";
import { UserDashboardAppointmentsPagination } from "./UserDashboardAppointmentsPagination";
import { useUserAppointments } from "../../hooks";
import type {
  UserDashboardAppointmentsContainerProps,
  UserDashboardAppointmentsFilter,
} from "@/types";

export const UserDashboardAppointmentsContainer = ({
  className,
}: UserDashboardAppointmentsContainerProps) => {
  const router = useRouter();
  const { data, isLoading, error, activeFilter } = useUserAppointments();

  const handleFilterChange = (filter: UserDashboardAppointmentsFilter) => {
    const params = new URLSearchParams();
    if (filter !== "all") {
      params.set("status", filter);
    }
    const query = params.toString();
    router.push(query ? `/dashboard/appointments?${query}` : "/dashboard/appointments");
  };

  const counts = data?.counts ?? {
    all: 0,
    confirmed: 0,
    completed: 0,
    cancelled: 0,
  };

  const appointments = data?.items ?? [];

  return (
    <div className={`flex flex-col gap-6 ${className ?? ""}`} dir="rtl">
      <UserDashboardAppointmentsHeader count={counts.all} />

      <UserDashboardAppointmentsFilterTabs
        activeFilter={activeFilter}
        onFilterChange={handleFilterChange}
        counts={counts}
      />

      {isLoading ? (
        <div className="flex flex-col gap-4 animate-pulse">
          <div className="h-56 rounded-2xl bg-white border border-slate-100" />
          <div className="h-56 rounded-2xl bg-white border border-slate-100" />
        </div>
      ) : error ? (
        <div className="bg-white rounded-2xl p-8 border border-rose-100 text-center text-rose-600 text-sm font-medium">
          {error}
        </div>
      ) : (
        <>
          <UserDashboardAppointmentsList appointments={appointments} />

          {data?.pagination && (
            <UserDashboardAppointmentsPagination
              pagination={data.pagination}
              activeFilter={activeFilter}
            />
          )}
        </>
      )}
    </div>
  );
};

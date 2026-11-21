"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { UserDashboardAppointmentsHeader } from "./UserDashboardAppointmentsHeader";
import { UserDashboardAppointmentsFilterTabs } from "./UserDashboardAppointmentsFilterTabs";
import { UserDashboardAppointmentsList } from "./UserDashboardAppointmentsList";
import { UserDashboardAppointmentsPagination } from "./UserDashboardAppointmentsPagination";
import { UserDashboardCancelAppointmentModal } from "./UserDashboardCancelAppointmentModal";
import { useUserAppointments } from "../../hooks";
import type {
  UserDashboardAppointmentItem,
  UserDashboardAppointmentsContainerProps,
  UserDashboardAppointmentsFilter,
} from "@/types";

export const UserDashboardAppointmentsContainer = ({
  className,
}: UserDashboardAppointmentsContainerProps) => {
  const router = useRouter();
  const { data, isLoading, error, activeFilter, refresh } = useUserAppointments();
  const [cancellingAppointment, setCancellingAppointment] =
    useState<UserDashboardAppointmentItem | null>(null);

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
          <UserDashboardAppointmentsList
            appointments={appointments}
            onCancelClick={(app) => setCancellingAppointment(app)}
          />

          {data?.pagination && (
            <UserDashboardAppointmentsPagination
              pagination={data.pagination}
              activeFilter={activeFilter}
            />
          )}
        </>
      )}

      <UserDashboardCancelAppointmentModal
        appointment={cancellingAppointment}
        isOpen={Boolean(cancellingAppointment)}
        onClose={() => setCancellingAppointment(null)}
        onSuccess={refresh}
      />
    </div>
  );
};
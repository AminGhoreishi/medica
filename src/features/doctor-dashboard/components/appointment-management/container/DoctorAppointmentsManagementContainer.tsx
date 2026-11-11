import { Suspense } from "react";
import { DoctorAppointmentsManagementActions } from "./DoctorAppointmentsManagementActions";
import { DoctorAppointmentsStatsBar } from "./DoctorAppointmentsStatsBar";
import { DoctorAppointmentsSection } from "../appointments";
import type { DoctorAppointmentsManagementContainerProps } from "@/types";

export const DoctorAppointmentsManagementContainer = ({
  searchParams,
  className,
}: DoctorAppointmentsManagementContainerProps) => {
  return (
    <div className={`flex flex-col gap-6 max-w-6xl mx-auto pb-10 ${className ?? ""}`}>
      <DoctorAppointmentsManagementActions />

      <DoctorAppointmentsStatsBar />

      <div className="rounded-2xl border border-slate-100 bg-white p-5 sm:p-6 shadow-2xs flex flex-col gap-5">
        <Suspense
          fallback={
            <div className="h-64 animate-pulse rounded-2xl bg-slate-50 border border-slate-100" />
          }
        >
          <DoctorAppointmentsSection searchParams={searchParams} />
        </Suspense>
      </div>
    </div>
  );
};

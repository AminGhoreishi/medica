import { Suspense } from "react";
import { DoctorAppointmentsPageHeaderContainer } from "../header";
import {
  DoctorAppointmentsDateNavContainer,
  DoctorAppointmentsDateNavSkeleton,
} from "../date-nav";
import {
  DoctorAppointmentsStatsContainer,
  DoctorAppointmentsStatsSkeleton,
} from "../stats";
import { DoctorAppointmentsTableSkeleton } from "./DoctorAppointmentsTableSkeleton";
import { DoctorAppointmentsSection } from "../../appointments";
import type { DoctorAppointmentsManagementContainerProps } from "@/types";

export const DoctorAppointmentsManagementContainer = ({
  searchParams,
  className,
}: DoctorAppointmentsManagementContainerProps) => {
  return (
    <div className={`flex flex-col gap-6 max-w-6xl mx-auto pb-10 ${className ?? ""}`}>
      <DoctorAppointmentsPageHeaderContainer />

      <Suspense fallback={<DoctorAppointmentsDateNavSkeleton />}>
        <DoctorAppointmentsDateNavContainer searchParams={searchParams} />
      </Suspense>

      <Suspense fallback={<DoctorAppointmentsStatsSkeleton />}>
        <DoctorAppointmentsStatsContainer />
      </Suspense>

      <div className="rounded-2xl border border-slate-100 bg-white p-5 sm:p-6 shadow-2xs flex flex-col gap-5">
        <Suspense fallback={<DoctorAppointmentsTableSkeleton />}>
          <DoctorAppointmentsSection searchParams={searchParams} />
        </Suspense>
      </div>
    </div>
  );
};

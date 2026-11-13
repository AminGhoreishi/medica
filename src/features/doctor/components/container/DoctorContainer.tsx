import { Suspense } from "react";
import { DoctorSidebarContainer, DoctorSidebarSkeleton } from "../sidebar";
import { DoctorMainContentContainer, DoctorMainContentSkeleton } from "../main-content";
import type { DoctorContainerProps } from "@/types";

export const DoctorContainer = ({ params }: DoctorContainerProps) => {
  return (
    <div className="container mx-auto py-8">
      <div className="grid grid-cols-12 gap-6">
        <div className="col-span-12 lg:col-span-3">
          <Suspense fallback={<DoctorSidebarSkeleton />}>
            <DoctorSidebarContainer params={params} />
          </Suspense>
        </div>
        <div className="col-span-12 lg:col-span-9">
          <Suspense fallback={<DoctorMainContentSkeleton />}>
            <DoctorMainContentContainer params={params} />
          </Suspense>
        </div>
      </div>
    </div>
  );
};

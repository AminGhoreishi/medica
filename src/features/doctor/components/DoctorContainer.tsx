import { DoctorMainContent } from "./DoctorMainContent";
import { DoctorSidebar } from "./DoctorSidebar";
import type { DoctorContainerProps } from "@/types";

export const DoctorContainer = async ({ params }: DoctorContainerProps) => {
  const { slug } = await params;

  return (
    <div className="container mx-auto py-8">
      <div className="grid grid-cols-12 gap-6">
        <div className="col-span-12 lg:col-span-9">
          <DoctorMainContent slug={slug} />
        </div>
        <div className="col-span-12 lg:col-span-3">
          <DoctorSidebar />
        </div>
      </div>
    </div>
  );
};

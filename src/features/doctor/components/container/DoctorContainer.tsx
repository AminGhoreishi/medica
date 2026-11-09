import { notFound } from "next/navigation";
import { DoctorMainContent } from "../main-content";
import { DoctorSidebar } from "../sidebar";
import { getDoctorWithSchedule } from "../../services";
import type { DoctorContainerProps } from "@/types";

export const DoctorContainer = async ({ params }: DoctorContainerProps) => {
  const { slug } = await params;
  const result = await getDoctorWithSchedule(slug);

  if (!result?.doctor) {
    notFound();
  }

  return (
    <div className="container mx-auto py-8">
      <div className="grid grid-cols-12 gap-6">
        <div className="col-span-12 lg:col-span-3">
          <DoctorSidebar doctor={result.doctor} />
        </div>
        <div className="col-span-12 lg:col-span-9">
          <DoctorMainContent
            doctor={result.doctor}
            schedule={result.schedule}
            bookedSlots={result.bookedSlots}
          />
        </div>
      </div>
    </div>
  );
};

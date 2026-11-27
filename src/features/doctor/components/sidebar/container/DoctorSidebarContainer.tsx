import { notFound } from "next/navigation";
import { DoctorSidebar } from "./DoctorSidebar";
import { getDoctorWithSchedule } from "../../../services";
import type { DoctorSidebarContainerProps } from "@/types";

export const DoctorSidebarContainer = async ({
  params,
  className,
}: DoctorSidebarContainerProps) => {
  const { slug } = await params;
  const result = await getDoctorWithSchedule(slug);

  if (!result?.doctor) {
    notFound();
  }

  return <DoctorSidebar doctor={result.doctor} className={className} />;
};

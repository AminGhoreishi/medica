import { Suspense } from "react";
import { DoctorContainer, getDoctorWithSchedule } from "@/features/doctor";
import type { Metadata } from "next";
import type { DoctorPageProps } from "@/types";

export async function generateMetadata({ params }: DoctorPageProps): Promise<Metadata> {
  const { slug } = await params;
  const result = await getDoctorWithSchedule(slug);

  if (!result?.doctor) {
    return {
      title: "پزشک یافت نشد | پزشک‌یاب",
    };
  }

  return {
    title: `${result.doctor.name} - ${result.doctor.specialty} | پزشک‌یاب`,
    description: result.doctor.bioSummary,
  };
}

export default function DoctorPage({ params }: DoctorPageProps) {
  return (
    <Suspense fallback={null}>
      <DoctorContainer params={params} />
    </Suspense>
  );
}

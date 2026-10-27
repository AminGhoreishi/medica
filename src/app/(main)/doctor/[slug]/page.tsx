import { Suspense } from "react";
import { DoctorContainer } from "@/features/doctor";
import type { DoctorPageProps } from "@/types";

export default function DoctorPage({ params }: DoctorPageProps) {
  return (
    <Suspense fallback={null}>
      <DoctorContainer params={params} />
    </Suspense>
  );
}

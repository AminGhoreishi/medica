import { Suspense } from "react";
import {
  DoctorsSearchBanner,
  DoctorsSearchBannerSkeleton,
  DoctorsContainer,
} from "@/features/doctors";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "جستجوی پزشکان متخصص | مدیکتو",
  description: "بهترین پزشکان در حوزه‌های تخصصی مختلف در مدیکتو",
};

export default function DoctorsPage() {
  return (
    <main className="container mx-auto px-4 py-8 lg:py-12 flex flex-col gap-10">
      <Suspense fallback={<DoctorsSearchBannerSkeleton />}>
        <DoctorsSearchBanner />
      </Suspense>

      <DoctorsContainer />
    </main>
  );
}

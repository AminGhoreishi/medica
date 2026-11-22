import { Suspense } from "react";
import {
  HeroSection,
  StatsSection,
  SpecialtiesSection,
  TopDoctorsSection,
  PopularDoctorsSection,
  PopularDoctorsSkeleton,
  BookingStepsSection,
  BlogSection,
  FaqSection,
} from "@/features/home";

export default function Home() {
  return (
    <main>
      <HeroSection />
      <SpecialtiesSection />
      <TopDoctorsSection />
      <BookingStepsSection />
      <Suspense fallback={<PopularDoctorsSkeleton />}>
        <PopularDoctorsSection />
      </Suspense>
      <StatsSection />
      <BlogSection />
      <FaqSection />
    </main>
  );
}

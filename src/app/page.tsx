import {
  HeroSection,
  StatsSection,
  SpecialtiesSection,
  TopDoctorsSection,
  PopularDoctorsSection,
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
      <PopularDoctorsSection />
      <StatsSection />
      <BlogSection />
      <FaqSection />
    </main>
  );
}

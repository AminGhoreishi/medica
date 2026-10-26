import {
  HeroSection,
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
      <PopularDoctorsSection />
      <BookingStepsSection />
      <BlogSection />
      <FaqSection />
    </main>
  );
}

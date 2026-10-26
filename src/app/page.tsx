import {
  HeroSection,
  SpecialtiesSection,
  TopDoctorsSection,
  PopularDoctorsSection,
  BookingStepsSection,
  BlogSection,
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
    </main>
  );
}

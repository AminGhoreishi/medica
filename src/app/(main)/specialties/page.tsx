import { Suspense } from "react";
import { connection } from "next/server";
import {
  SpecialtiesContainer,
  SpecialtiesSkeleton,
  getSpecialties,
} from "@/features/specialties";
import type { Metadata } from "next";
import type { SpecialtiesPageProps } from "@/types";

export const metadata: Metadata = {
  title: "لیست تخصص‌های پزشکی و خدمات درمانی | پزشک‌یاب",
  description:
    "جامع‌ترین فهرست تخصص‌های پزشکی و خدمات سلامت با دسته‌بندی موضوعی و تصویری، امکان جستجوی هوشمند و رزرو آنلاین نوبت بهترین پزشکان متخصص و فوق‌تخصص.",
};

const SpecialtiesContent = async ({
  searchParams,
}: {
  searchParams: SpecialtiesPageProps["searchParams"];
}) => {
  await connection();
  const params = await searchParams;
  const specialties = await getSpecialties(params);
  return <SpecialtiesContainer initialSpecialties={specialties} />;
};

export default function SpecialtiesPage({ searchParams }: SpecialtiesPageProps) {
  return (
    <main className="container mx-auto py-8 sm:py-12 px-4 sm:px-6 lg:px-8" dir="rtl">
      <Suspense fallback={<SpecialtiesSkeleton />}>
        <SpecialtiesContent searchParams={searchParams} />
      </Suspense>
    </main>
  );
}

import { Suspense } from "react";
import {
  AdminDoctorsContainer,
  AdminDoctorsSkeleton,
} from "@/features/admin";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "مدیریت پزشکان | مدیریت پزشک‌یاب",
  description: "مدیریت و نظارت بر پزشکان تاییدشده در سامانه",
};

export default function AdminDoctorsPage() {
  return (
    <Suspense fallback={<AdminDoctorsSkeleton />}>
      <AdminDoctorsContainer />
    </Suspense>
  );
}

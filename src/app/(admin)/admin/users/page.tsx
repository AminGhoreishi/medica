import { Suspense } from "react";
import {
  AdminUsersContainer,
  AdminUsersSkeleton,
} from "@/features/admin";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "مدیریت کاربران | مدیریت مدیکا",
  description: "مدیریت و نظارت بر کاربران و سطوح دسترسی سامانه",
};

export default function AdminUsersPage() {
  return (
    <Suspense fallback={<AdminUsersSkeleton />}>
      <AdminUsersContainer />
    </Suspense>
  );
}

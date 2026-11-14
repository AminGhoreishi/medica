import { Suspense } from "react";
import type { Metadata } from "next";
import {
  UserDashboardBookmarksContainer,
  UserDashboardBookmarksSkeleton,
} from "@/features/dashboard";

export const metadata: Metadata = {
  title: "پزشکان نشان‌شده | پیشخوان کاربری",
  description: "لیست پزشکان نشان‌شده و ذخیره‌شده شما در سامانه پزشک‌یاب",
};

export default function DashboardBookmarksPage() {
  return (
    <Suspense fallback={<UserDashboardBookmarksSkeleton />}>
      <UserDashboardBookmarksContainer />
    </Suspense>
  );
}

import { Suspense } from "react";
import type { Metadata } from "next";
import {
  UserProfileContainer,
  UserProfileSkeleton,
} from "@/features/dashboard";

export const metadata: Metadata = {
  title: "اطلاعات حساب کاربری | پیشخوان بیمار",
  description: "مشاهده و ویرایش اطلاعات فردی و تنظیمات امنیتی حساب کاربری شما در پزشک‌یاب",
};

export default function DashboardProfilePage() {
  return (
    <Suspense fallback={<UserProfileSkeleton />}>
      <UserProfileContainer />
    </Suspense>
  );
}

import { Suspense } from "react";
import {
  DoctorProfileFormContainer,
  DoctorProfileSkeleton,
  getDoctorProfileData,
} from "@/features/doctor-dashboard";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "تنظیمات پروفایل و مطب | پنل مدیریت پزشک",
  description: "ویرایش بیوگرافی، اطلاعات تماس مطب، هزینه ویزیت و تصاویر گالری",
};

const DoctorProfileContent = async () => {
  const profileData = await getDoctorProfileData();
  return <DoctorProfileFormContainer initialData={profileData ?? undefined} />;
};

export default function DoctorDashboardProfilePage() {
  return (
    <Suspense fallback={<DoctorProfileSkeleton />}>
      <DoctorProfileContent />
    </Suspense>
  );
}

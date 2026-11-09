import { DoctorProfileFormContainer } from "@/features/doctor-dashboard";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "تنظیمات پروفایل و مطب | پنل مدیریت پزشک",
  description: "ویرایش بیوگرافی، اطلاعات تماس مطب، هزینه ویزیت و تصاویر گالری",
};

export default function DoctorDashboardProfilePage() {
  return <DoctorProfileFormContainer />;
}


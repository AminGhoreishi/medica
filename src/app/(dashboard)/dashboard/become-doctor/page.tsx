import { Suspense } from "react";
import { connection } from "next/server";
import { redirect } from "next/navigation";
import { auth } from "@/auth";
import { UserDashboardBecomeDoctorForm } from "@/features/dashboard";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "عضویت و ثبت اطلاعات پزشک | پزشک‌یاب",
  description: "ارتقای حساب کاربری و فعال‌سازی پنل مدیریت پزشک در سامانه پزشک‌یاب",
};

const BecomeDoctorContent = async () => {
  await connection();
  const session = await auth();

  if (!session?.user?.id) {
    redirect("/login");
  }

  const role = (session.user as { role?: string }).role;
  if (role === "doctor") {
    redirect("/doctor-dashboard");
  }

  return (
    <UserDashboardBecomeDoctorForm userFullName={session.user.name ?? undefined} />
  );
};

export default function BecomeDoctorPage() {
  return (
    <Suspense
      fallback={
        <div className="h-[480px] max-w-3xl mx-auto rounded-3xl bg-white border border-slate-100 shadow-xs animate-pulse" />
      }
    >
      <BecomeDoctorContent />
    </Suspense>
  );
}

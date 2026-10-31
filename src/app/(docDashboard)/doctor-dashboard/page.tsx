import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "پنل مدیریت پزشک | پزشک‌یاب",
  description: "داشبورد مدیریت نوبت‌ها و اطلاعات پزشک",
};

export default function DoctorDashboardPage() {
  return (
    <main className="container mx-auto p-6">
      <h1 className="text-2xl font-bold text-slate-800">داشبورد پزشک</h1>
    </main>
  );
}


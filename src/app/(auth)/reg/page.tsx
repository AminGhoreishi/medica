import { RegisterForm } from "@/features/auth";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "ثبت نام | مدیکتو",
  description: "ثبت نام پزشک و بیمار در سامانه نوبت‌دهی مدیکتو",
};

export default function RegisterPage() {
  return (
    <main className="min-h-screen bg-slate-50/60 flex items-center justify-center p-4 py-8">
      <RegisterForm />
    </main>
  );
}

import { LoginForm } from "@/features/auth";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "ورود | پزشک‌یاب",
  description: "ورود به حساب کاربری در سامانه نوبت‌دهی پزشک‌یاب",
};

export default function LoginPage() {
  return (
    <main className="min-h-screen bg-slate-50/60 flex items-center justify-center p-4 py-8">
      <LoginForm />
    </main>
  );
}

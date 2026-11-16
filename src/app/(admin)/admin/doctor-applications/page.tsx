import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "درخواست‌های عضویت پزشکان | مدیریت پزشک‌یاب",
  description: "بررسی و مدیریت درخواست‌های عضویت پزشکان جدید",
};

export default function AdminDoctorApplicationsPage() {
  return (
    <Card className="border border-slate-100 shadow-xs">
      <CardHeader>
        <CardTitle>درخواست‌های عضویت پزشکان</CardTitle>
        <CardDescription>
          بررسی مدارک، احراز هویت شماره نظام پزشکی و تأیید یا رد درخواست‌ها
        </CardDescription>
      </CardHeader>
      <CardContent>
        <p className="text-xs text-slate-500">
          جدول درخواست‌های در انتظار بررسی و سابقه درخواست‌ها به‌زودی در این بخش قرار می‌گیرد.
        </p>
      </CardContent>
    </Card>
  );
}

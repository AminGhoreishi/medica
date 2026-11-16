import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "پیشخوان مدیریت | پزشک‌یاب",
  description: "داشبورد و پیشخوان مدیریت سیستم پزشک‌یاب",
};

export default function AdminOverviewPage() {
  return (
    <Card className="border border-slate-100 shadow-xs">
      <CardHeader>
        <CardTitle>پیشخوان مدیریت سامانه</CardTitle>
        <CardDescription>
          نمای کلی از آمار، عملکرد و فعالیت‌های سامانه نوبت‌دهی پزشک‌یاب
        </CardDescription>
      </CardHeader>
      <CardContent>
        <p className="text-xs text-slate-500">
          برای مدیریت بخش‌های مختلف سامانه، از گزینه‌های سایدبار سمت راست استفاده کنید.
        </p>
      </CardContent>
    </Card>
  );
}

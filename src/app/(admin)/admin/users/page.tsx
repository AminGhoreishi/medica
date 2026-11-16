import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "مدیریت کاربران | مدیریت پزشک‌یاب",
  description: "مدیریت کاربران و بیماران ثبت‌نامی در سامانه",
};

export default function AdminUsersPage() {
  return (
    <Card className="border border-slate-100 shadow-xs">
      <CardHeader>
        <CardTitle>مدیریت کاربران و بیماران</CardTitle>
        <CardDescription>
          مشاهده لیست اعضا، شماره تماس، نقش‌های کاربری و سوابق فعالیت
        </CardDescription>
      </CardHeader>
      <CardContent>
        <p className="text-xs text-slate-500">
          جدول مدیریت کاربران و تغییر سطح دسترسی اعضا در این بخش قرار می‌گیرد.
        </p>
      </CardContent>
    </Card>
  );
}

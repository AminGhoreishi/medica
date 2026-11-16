import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "مدیریت پزشکان | مدیریت پزشک‌یاب",
  description: "مدیریت و نظارت بر پزشکان تاییدشده در سامانه",
};

export default function AdminDoctorsPage() {
  return (
    <Card className="border border-slate-100 shadow-xs">
      <CardHeader>
        <CardTitle>مدیریت پزشکان سامانه</CardTitle>
        <CardDescription>
          لیست پزشکان فعال، ویرایش اطلاعات، تغییر وضعیت یا تعلیق موقت
        </CardDescription>
      </CardHeader>
      <CardContent>
        <p className="text-xs text-slate-500">
          لیست پزشکان تاییدشده در سامانه به‌زودی در این بخش نمایش داده می‌شود.
        </p>
      </CardContent>
    </Card>
  );
}

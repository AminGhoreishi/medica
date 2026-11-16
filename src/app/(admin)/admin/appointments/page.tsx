import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "مدیریت نوبت‌ها | مدیریت پزشک‌یاب",
  description: "مدیریت کلیه نوبت‌های ثبت‌شده در سامانه",
};

export default function AdminAppointmentsPage() {
  return (
    <Card className="border border-slate-100 shadow-xs">
      <CardHeader>
        <CardTitle>مدیریت نوبت‌های سامانه</CardTitle>
        <CardDescription>
          نظارت بر نوبت‌های رزروشده، پیگیری وضعیت و مدیریت لغو نوبت‌ها
        </CardDescription>
      </CardHeader>
      <CardContent>
        <p className="text-xs text-slate-500">
          لیست و فیلترهای نوبت‌های ثبت‌شده سراسر پلتفرم در این بخش قرار می‌گیرد.
        </p>
      </CardContent>
    </Card>
  );
}

import Link from "next/link";
import { LuMapPin, LuCalendar, LuStethoscope, LuShieldCheck } from "react-icons/lu";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
} from "@/components/ui";
import { ContactHeader } from "./ContactHeader";
import { ContactInfoCards } from "./ContactInfoCards";
import { ContactForm } from "./ContactForm";
import { ContactFaqSection } from "./ContactFaqSection";
import type { ContactContainerProps } from "@/types";

export const ContactContainer = ({ className }: ContactContainerProps) => {
  return (
    <div
      className={`max-w-6xl mx-auto px-4 sm:px-6 py-8 sm:py-12 flex flex-col gap-10 sm:gap-14 ${
        className ?? ""
      }`}
      dir="rtl"
    >
      <ContactHeader />

      <ContactInfoCards />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-7">
          <ContactForm />
        </div>

        <div className="lg:col-span-5 flex flex-col gap-4">
          <Card className="border border-slate-100 shadow-xs bg-white">
            <CardHeader className="pb-3">
              <div className="size-10 rounded-xl bg-cyan-50 text-[#0096a6] flex items-center justify-center mb-2">
                <LuMapPin className="size-5" />
              </div>
              <CardTitle className="text-base text-slate-800">موقعیت و نقشه دفتر</CardTitle>
              <CardDescription className="text-xs text-slate-400">
                تهران، میدان ونک، خیابان ملاصدرا، پلاک ۲۴، ساختمان پزشک‌یاب
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="h-44 w-full rounded-xl bg-slate-50 border border-slate-100 flex flex-col items-center justify-center text-slate-400 p-4 text-center">
                <LuMapPin className="size-8 text-[#0096a6] mb-2 animate-bounce" />
                <span className="text-xs font-bold text-slate-700">میدان ونک - ملاصدرا</span>
                <span className="text-[11px] text-slate-400 mt-1">
                  دسترسی آسان با ایستگاه بی‌آرتی و مترو حقانی
                </span>
              </div>
            </CardContent>
          </Card>

          <Card className="border border-slate-100 shadow-xs bg-linear-to-br from-white to-cyan-50/30">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm text-slate-800 flex items-center gap-2">
                <LuShieldCheck className="size-4 text-emerald-600" />
                <span>دسترسی‌های سریع</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="grid grid-cols-2 gap-2 text-xs">
              <Link
                href="/doctors"
                className="p-3 rounded-xl bg-white border border-slate-100 hover:border-cyan-200 transition-colors flex items-center gap-2 font-semibold text-slate-700"
              >
                <LuStethoscope className="size-4 text-[#0096a6]" />
                <span>جستجوی پزشک</span>
              </Link>
              <Link
                href="/dashboard/appointments"
                className="p-3 rounded-xl bg-white border border-slate-100 hover:border-cyan-200 transition-colors flex items-center gap-2 font-semibold text-slate-700"
              >
                <LuCalendar className="size-4 text-[#0096a6]" />
                <span>نوبت‌های من</span>
              </Link>
            </CardContent>
          </Card>
        </div>
      </div>

      <ContactFaqSection />
    </div>
  );
};

"use client";

import { LuSend } from "react-icons/lu";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  Input,
  Textarea,
  Button,
} from "@/components/ui";
import { ContactFormSuccess } from "./ContactFormSuccess";
import { useContactForm } from "../../hooks";
import { CONTACT_SUBJECT_OPTIONS } from "../../constants/contact.constants";
import type { ContactFormProps } from "@/types";

export const ContactForm = ({ className }: ContactFormProps) => {
  const {
    register,
    handleSubmit,
    errors,
    isSubmitting,
    isSuccess,
    submitError,
    resetSuccess,
  } = useContactForm();

  return (
    <Card className={`border border-slate-100 shadow-xs bg-white ${className ?? ""}`} dir="rtl">
      <CardHeader>
        <CardTitle className="text-lg text-slate-800">ارسال پیام به پشتیبانی</CardTitle>
        <CardDescription className="text-xs text-slate-400">
          فرم زیر را تکمیل فرمایید تا در کمترین زمان با شما ارتباط برقرار شود.
        </CardDescription>
      </CardHeader>
      <CardContent>
        {isSuccess ? (
          <ContactFormSuccess onReset={resetSuccess} />
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            {submitError && (
              <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-xs text-rose-700 font-medium">
                {submitError}
              </div>
            )}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-slate-700">نام و نام خانوادگی *</label>
                <Input
                  {...register("fullName")}
                  placeholder="مثال: علی محمدی"
                  aria-invalid={!!errors.fullName}
                />
                {errors.fullName && (
                  <p className="text-[11px] text-rose-500 font-medium">{errors.fullName.message}</p>
                )}
              </div>
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-slate-700">شماره موبایل *</label>
                <Input
                  dir="ltr"
                  {...register("phone")}
                  placeholder="09123456789"
                  className="font-dana ss02 text-right"
                  aria-invalid={!!errors.phone}
                />
                {errors.phone && (
                  <p className="text-[11px] text-rose-500 font-medium">{errors.phone.message}</p>
                )}
              </div>
            </div>
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-slate-700">موضوع پیام</label>
              <select
                {...register("subject")}
                className="w-full h-10 px-3 rounded-xl border border-slate-200 bg-white text-xs sm:text-sm text-slate-800 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
              >
                {CONTACT_SUBJECT_OPTIONS.map((opt) => (
                  <option key={opt.id} value={opt.id}>
                    {opt.label}
                  </option>
                ))}
              </select>
              {errors.subject && (
                <p className="text-[11px] text-rose-500 font-medium">{errors.subject.message}</p>
              )}
            </div>
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-slate-700">متن پیام *</label>
              <Textarea
                rows={4}
                {...register("message")}
                placeholder="توضیحات خود را اینجا بنویسید..."
                aria-invalid={!!errors.message}
              />
              {errors.message && (
                <p className="text-[11px] text-rose-500 font-medium">{errors.message.message}</p>
              )}
            </div>
            <Button
              type="submit"
              size="lg"
              isLoading={isSubmitting}
              className="w-full bg-[#0096a6] hover:bg-[#008394] text-white font-bold"
            >
              <LuSend className="size-4 ml-2" />
              <span>ارسال پیام</span>
            </Button>
          </form>
        )}
      </CardContent>
    </Card>
  );
};
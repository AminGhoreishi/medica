"use client";

import { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  Input,
} from "@/components/ui";
import type { DoctorNewAppointmentModalProps } from "@/types";

export const DoctorNewAppointmentModal = ({
  isOpen,
  onClose,
  onSuccess,
}: DoctorNewAppointmentModalProps) => {
  const [patientName, setPatientName] = useState("");
  const [patientPhone, setPatientPhone] = useState("");
  const [nationalCode, setNationalCode] = useState("");
  const [time, setTime] = useState("۱۰:۰۰");
  const [serviceType, setServiceType] = useState("ویزیت حضوری مطب");
  const [notes, setNotes] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!patientName.trim() || !patientPhone.trim()) {
      return;
    }
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      onSuccess?.();
      onClose();
    }, 500);
  };

  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <DialogContent dir="rtl" className="max-w-md sm:max-w-lg">
        <DialogHeader>
          <DialogTitle>ثبت نوبت دستی / حضوری</DialogTitle>
          <DialogDescription>
            ثبت نوبت جدید توسط پزشک یا منشی برای مراجعین تلفنی یا حضوری
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="flex flex-col gap-3.5 py-1 text-xs sm:text-sm">
          <div className="flex flex-col gap-1">
            <label className="text-xs font-semibold text-slate-700">
              نام و نام خانوادگی بیمار <span className="text-rose-500">*</span>
            </label>
            <Input
              value={patientName}
              onChange={(e) => setPatientName(e.target.value)}
              placeholder="مثال: نرگس امینی"
              required
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="flex flex-col gap-1">
              <label className="text-xs font-semibold text-slate-700">
                شماره موبایل <span className="text-rose-500">*</span>
              </label>
              <Input
                value={patientPhone}
                onChange={(e) => setPatientPhone(e.target.value)}
                placeholder="۰۹۱۲۳۴۵۶۷۸۹"
                dir="ltr"
                required
              />
            </div>

            <div className="flex flex-col gap-1">
              <label className="text-xs font-semibold text-slate-700">کد ملی</label>
              <Input
                value={nationalCode}
                onChange={(e) => setNationalCode(e.target.value)}
                placeholder="۱۰ رقم بدون خط تیره"
                dir="ltr"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="flex flex-col gap-1">
              <label className="text-xs font-semibold text-slate-700">ساعت نوبت</label>
              <Input
                value={time}
                onChange={(e) => setTime(e.target.value)}
                placeholder="مثال: ۱۱:۳۰"
              />
            </div>

            <div className="flex flex-col gap-1">
              <label className="text-xs font-semibold text-slate-700">نوع ویزیت</label>
              <Input
                value={serviceType}
                onChange={(e) => setServiceType(e.target.value)}
                placeholder="ویزیت عمومی، مشاوره..."
              />
            </div>
          </div>

          <div className="flex flex-col gap-1">
            <label className="text-xs font-semibold text-slate-700">علت مراجعه / یادداشت منشی</label>
            <textarea
              rows={2}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="توضیحات و سوابق مراجعه بیمار..."
              className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs sm:text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
            />
          </div>

          <div className="flex items-center justify-end gap-2.5 pt-3 border-t border-slate-100">
            <button
              type="button"
              onClick={onClose}
              disabled={isSubmitting}
              className="px-4 py-2 rounded-xl border border-slate-200 text-slate-600 hover:bg-slate-50 transition-colors cursor-pointer"
            >
              انصراف
            </button>
            <button
              type="submit"
              disabled={isSubmitting}
              className="px-5 py-2 rounded-xl bg-blue-600 text-white font-semibold hover:bg-blue-700 disabled:opacity-50 transition-colors cursor-pointer shadow-xs"
            >
              {isSubmitting ? "در حال ثبت..." : "ثبت و رزرو نوبت"}
            </button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
};


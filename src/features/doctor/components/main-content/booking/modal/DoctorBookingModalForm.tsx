"use client";

import { Input } from "@/components/ui";
import { useDoctorBookingForm } from "../../../../hooks/use-doctor-booking-form";
import type { DoctorBookingModalFormProps } from "@/types";

export const DoctorBookingModalForm = ({
  doctorSlug,
  selectedDate,
  selectedTime,
  onSuccess,
  onCancel,
}: DoctorBookingModalFormProps) => {
  const {
    register,
    onSubmit,
    serverError,
    formState: { errors, isSubmitting },
  } = useDoctorBookingForm(doctorSlug, selectedDate, selectedTime, onSuccess);

  return (
    <>
      {serverError && (
        <div className="rounded-xl bg-rose-50 border border-rose-200 p-3 text-xs text-rose-700">
          {serverError}
        </div>
      )}

      <form onSubmit={onSubmit} className="flex flex-col gap-3.5">
        <div className="flex flex-col gap-1">
          <label className="text-xs font-semibold text-slate-700">
            نام و نام خانوادگی بیمار <span className="text-rose-500">*</span>
          </label>
          <Input
            {...register("patientName")}
            placeholder="مثال: علی محمدی"
            className={errors.patientName ? "border-rose-400" : ""}
          />
          {errors.patientName && (
            <span className="text-[11px] text-rose-500">{errors.patientName.message}</span>
          )}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div className="flex flex-col gap-1">
            <label className="text-xs font-semibold text-slate-700">
              شماره موبایل <span className="text-rose-500">*</span>
            </label>
            <Input
              {...register("patientPhone")}
              placeholder="۰۹۱۲۳۴۵۶۷۸۹"
              dir="ltr"
              className={errors.patientPhone ? "border-rose-400" : ""}
            />
            {errors.patientPhone && (
              <span className="text-[11px] text-rose-500">{errors.patientPhone.message}</span>
            )}
          </div>

          <div className="flex flex-col gap-1">
            <label className="text-xs font-semibold text-slate-700">
              کد ملی (اختیاری)
            </label>
            <Input
              {...register("nationalCode")}
              placeholder="۱۰ رقم بدون فاصله"
              dir="ltr"
              className={errors.nationalCode ? "border-rose-400" : ""}
            />
            {errors.nationalCode && (
              <span className="text-[11px] text-rose-500">{errors.nationalCode.message}</span>
            )}
          </div>
        </div>

        <div className="flex flex-col gap-1">
          <label className="text-xs font-semibold text-slate-700">
            علت مراجعه یا توضیحات (اختیاری)
          </label>
          <textarea
            {...register("notes")}
            rows={2}
            placeholder="در صورت تمایل، علائم یا توضیحی برای پزشک بنویسید..."
            className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs sm:text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
          />
        </div>

        <div className="flex items-center justify-end gap-2.5 pt-2">
          <button
            type="button"
            onClick={onCancel}
            disabled={isSubmitting}
            className="px-4 py-2.5 rounded-xl border border-slate-200 text-xs sm:text-sm font-semibold text-slate-600 hover:bg-slate-50 transition-colors cursor-pointer"
          >
            انصراف
          </button>
          <button
            type="submit"
            disabled={isSubmitting}
            className="px-5 py-2.5 rounded-xl bg-blue-600 text-xs sm:text-sm font-bold text-white hover:bg-blue-700 disabled:opacity-50 transition-all cursor-pointer shadow-xs"
          >
            {isSubmitting ? "در حال ثبت نوبت..." : "ثبت نوبت"}
          </button>
        </div>
      </form>
    </>
  );
};

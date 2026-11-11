import { Input } from "@/components/ui";
import type { DoctorNewAppointmentFormFieldsProps } from "@/types";

export const DoctorNewAppointmentFormFields = ({
  register,
  errors,
  className,
}: DoctorNewAppointmentFormFieldsProps) => {
  return (
    <div className={`flex flex-col gap-3.5 ${className ?? ""}`} dir="rtl">
      <div className="flex flex-col gap-1">
        <label className="text-xs font-semibold text-slate-700">
          نام و نام خانوادگی بیمار <span className="text-rose-500">*</span>
        </label>
        <Input
          placeholder="مثال: نرگس امینی"
          {...register("patientName")}
        />
        {errors.patientName?.message && (
          <span className="text-[11px] text-red-500 mt-0.5 pe-1">
            {errors.patientName.message}
          </span>
        )}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div className="flex flex-col gap-1">
          <label className="text-xs font-semibold text-slate-700">
            شماره موبایل <span className="text-rose-500">*</span>
          </label>
          <Input
            placeholder="۰۹۱۲۳۴۵۶۷۸۹"
            dir="ltr"
            {...register("patientPhone")}
          />
          {errors.patientPhone?.message && (
            <span className="text-[11px] text-red-500 mt-0.5 pe-1">
              {errors.patientPhone.message}
            </span>
          )}
        </div>

        <div className="flex flex-col gap-1">
          <label className="text-xs font-semibold text-slate-700">کد ملی</label>
          <Input
            placeholder="۱۰ رقم بدون خط تیره"
            dir="ltr"
            {...register("nationalCode")}
          />
          {errors.nationalCode?.message && (
            <span className="text-[11px] text-red-500 mt-0.5 pe-1">
              {errors.nationalCode.message}
            </span>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div className="flex flex-col gap-1">
          <label className="text-xs font-semibold text-slate-700">
            ساعت نوبت <span className="text-rose-500">*</span>
          </label>
          <Input
            placeholder="مثال: ۱۱:۳۰"
            {...register("timeSlot")}
          />
          {errors.timeSlot?.message && (
            <span className="text-[11px] text-red-500 mt-0.5 pe-1">
              {errors.timeSlot.message}
            </span>
          )}
        </div>

        <div className="flex flex-col gap-1">
          <label className="text-xs font-semibold text-slate-700">
            نوع ویزیت <span className="text-rose-500">*</span>
          </label>
          <Input
            placeholder="ویزیت عمومی، مشاوره..."
            {...register("serviceType")}
          />
          {errors.serviceType?.message && (
            <span className="text-[11px] text-red-500 mt-0.5 pe-1">
              {errors.serviceType.message}
            </span>
          )}
        </div>
      </div>

      <div className="flex flex-col gap-1">
        <label className="text-xs font-semibold text-slate-700">علت مراجعه / یادداشت منشی</label>
        <textarea
          rows={2}
          placeholder="توضیحات و سوابق مراجعه بیمار..."
          className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs sm:text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
          {...register("notes")}
        />
        {errors.notes?.message && (
          <span className="text-[11px] text-red-500 mt-0.5 pe-1">
            {errors.notes.message}
          </span>
        )}
      </div>
    </div>
  );
};


import { LuBuilding2, LuPhone, LuMapPin, LuCoins, LuFileText } from "react-icons/lu";
import { Input, Textarea } from "@/components/ui";
import { UserDashboardSpecialtyCombobox } from "./UserDashboardSpecialtyCombobox";
import type { UserDashboardBecomeDoctorFieldsProps } from "@/types";

export const UserDashboardBecomeDoctorFields = ({
  register,
  errors,
  currentSpecialty,
  currentVisitFee,
  onSpecialtyChange,
  onVisitFeeChange,
}: UserDashboardBecomeDoctorFieldsProps) => {
  return (
    <div className="flex flex-col gap-5">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-start">
        <div className="flex flex-col gap-1.5">
          <label className="text-xs font-semibold text-slate-700 flex items-center gap-1.5">
            <LuBuilding2 className="size-3.5 text-slate-400" />
            کد نظام پزشکی
          </label>
          <Input
            type="text"
            dir="ltr"
            placeholder="مثال: ۱۲۳۴۵۶"
            {...register("medicalCouncilCode")}
            className={errors.medicalCouncilCode ? "border-rose-400 focus-visible:border-rose-500" : ""}
          />
          {errors.medicalCouncilCode && (
            <span className="text-[11px] font-medium text-rose-500">
              {errors.medicalCouncilCode.message}
            </span>
          )}
        </div>

        <UserDashboardSpecialtyCombobox
          value={currentSpecialty}
          onChange={onSpecialtyChange}
          error={errors.specialtySlug?.message}
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="flex flex-col gap-1.5">
          <label className="text-xs font-semibold text-slate-700 flex items-center gap-1.5">
            <LuPhone className="size-3.5 text-slate-400" />
            شماره تماس ثابت یا همراه مطب
          </label>
          <Input
            type="text"
            dir="ltr"
            placeholder="مثال: ۰۲۱۸۸۸۸۸۸۸۸"
            {...register("phone")}
            className={errors.phone ? "border-rose-400 focus-visible:border-rose-500" : ""}
          />
          {errors.phone && (
            <span className="text-[11px] font-medium text-rose-500">
              {errors.phone.message}
            </span>
          )}
        </div>

        <div className="flex flex-col gap-1.5">
          <label className="text-xs font-semibold text-slate-700 flex items-center gap-1.5">
            <LuCoins className="size-3.5 text-slate-400" />
            هزینه ویزیت پایه
          </label>
          <div className="relative">
            <Input
              type="text"
              dir="ltr"
              placeholder="مثال: ۵۰۰,۰۰۰"
              value={currentVisitFee}
              onChange={onVisitFeeChange}
              className={`pl-14 ${errors.visitFee ? "border-rose-400 focus-visible:border-rose-500" : ""}`}
            />
            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-xs text-slate-400 font-medium pointer-events-none select-none">
              تومان
            </span>
          </div>
          {errors.visitFee && (
            <span className="text-[11px] font-medium text-rose-500">
              {errors.visitFee.message}
            </span>
          )}
        </div>
      </div>

      <div className="flex flex-col gap-1.5">
        <label className="text-xs font-semibold text-slate-700 flex items-center gap-1.5">
          <LuMapPin className="size-3.5 text-slate-400" />
          نشانی دقیق مطب یا کلینیک
        </label>
        <Textarea
          rows={2}
          placeholder="تهران، خیابان ولیعصر، بالاتر از میدان ونک، کوچه نگار، ساختمان پزشکان..."
          {...register("address")}
          className={errors.address ? "border-rose-400 focus-visible:border-rose-500" : ""}
        />
        {errors.address && (
          <span className="text-[11px] font-medium text-rose-500">
            {errors.address.message}
          </span>
        )}
      </div>

      <div className="flex flex-col gap-1.5">
        <label className="text-xs font-semibold text-slate-700 flex items-center gap-1.5">
          <LuFileText className="size-3.5 text-slate-400" />
          خلاصه معرفی و سوابق (اختیاری)
        </label>
        <Textarea
          rows={2}
          placeholder="مثال: فارغ‌التحصیل دانشگاه علوم پزشکی تهران، با بیش از ۱۰ سال سابقه..."
          {...register("bioSummary")}
        />
      </div>
    </div>
  );
};
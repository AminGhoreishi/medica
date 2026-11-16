"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  LuStethoscope,
  LuCircleCheck,
  LuCircleAlert,
  LuBuilding2,
  LuPhone,
  LuMapPin,
  LuCoins,
  LuFileText,
} from "react-icons/lu";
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
import { UserDashboardSpecialtyCombobox } from "./UserDashboardSpecialtyCombobox";
import { becomeDoctorSchema } from "../../schemas";
import { becomeDoctorAction } from "../../actions";
import { toEnglishDigits } from "@/utils";
import type {
  BecomeDoctorFormData,
  UserDashboardBecomeDoctorFormProps,
} from "@/types";

export const UserDashboardBecomeDoctorForm = ({
  userFullName,
  className,
}: UserDashboardBecomeDoctorFormProps) => {
  const router = useRouter();
  const [serverError, setServerError] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    setValue,
    control,
    formState: { errors, isSubmitting },
  } = useForm<BecomeDoctorFormData>({
    resolver: zodResolver(becomeDoctorSchema),
    defaultValues: {
      medicalCouncilCode: "",
      specialtySlug: "cardiology",
      phone: "",
      address: "",
      visitFee: "500,000",
      bioSummary: "",
    },
  });

  const currentVisitFee = useWatch({ control, name: "visitFee" }) ?? "";
  const currentSpecialty = useWatch({ control, name: "specialtySlug" }) ?? "cardiology";

  const handleVisitFeeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const raw = e.target.value;
    const cleanDigits = toEnglishDigits(raw).replace(/\D/g, "");

    if (!cleanDigits) {
      setValue("visitFee", "", { shouldValidate: true, shouldDirty: true });
      return;
    }

    const formatted = Number(cleanDigits).toLocaleString("en-US");
    setValue("visitFee", formatted, { shouldValidate: true, shouldDirty: true });
  };

  const handleFormSubmit = async (data: BecomeDoctorFormData) => {
    setServerError(null);
    setSuccessMessage(null);

    const result = await becomeDoctorAction(data);

    if (!result.success) {
      setServerError(result.message || "خطایی در ثبت اطلاعات رخ داد.");
      return;
    }

    setSuccessMessage(result.message || "درخواست شما با موفقیت ثبت شد.");

    setTimeout(() => {
      router.refresh();
    }, 1200);
  };

  return (
    <Card className={`max-w-3xl mx-auto ${className ?? ""}`} dir="rtl">
      <CardHeader>
        <div className="flex items-center gap-3">
          <div className="size-12 rounded-2xl bg-cyan-50 text-[#0096a6] flex items-center justify-center shrink-0">
            <LuStethoscope className="size-6" />
          </div>
          <div className="flex flex-col gap-1">
            <CardTitle>عضویت و ثبت اطلاعات پزشک</CardTitle>
            <CardDescription>
              {userFullName ? `همکار گرامی ${userFullName}؛ ` : ""}
              لطفاً مشخصات مطب و شماره نظام پزشکی خود را جهت فعال‌سازی پنل پزشکی وارد کنید.
            </CardDescription>
          </div>
        </div>
      </CardHeader>

      <CardContent>
        {serverError && (
          <div className="mb-6 flex items-center gap-2 p-3.5 rounded-2xl bg-rose-50 border border-rose-200 text-rose-800 text-xs sm:text-sm font-medium">
            <LuCircleAlert className="size-5 text-rose-600 shrink-0" />
            <span>{serverError}</span>
          </div>
        )}

        {successMessage && (
          <div className="mb-6 flex items-center gap-2 p-3.5 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs sm:text-sm font-medium">
            <LuCircleCheck className="size-5 text-emerald-600 shrink-0" />
            <span>{successMessage}</span>
          </div>
        )}

        <form onSubmit={handleSubmit(handleFormSubmit)} className="flex flex-col gap-5" noValidate>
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
              onChange={(val) => setValue("specialtySlug", val, { shouldValidate: true, shouldDirty: true })}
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
                  onChange={handleVisitFeeChange}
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

          <Button type="submit" isLoading={isSubmitting} className="w-full mt-2">
            ثبت اطلاعات و فعال‌سازی پنل پزشک
          </Button>
        </form>
      </CardContent>
    </Card>
  );
};

"use client";

import { LuStethoscope } from "react-icons/lu";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  Button,
} from "@/components/ui";
import { UserDashboardBecomeDoctorAlerts } from "./UserDashboardBecomeDoctorAlerts";
import { UserDashboardBecomeDoctorFields } from "./UserDashboardBecomeDoctorFields";
import { useBecomeDoctorForm } from "../../../hooks";
import type { UserDashboardBecomeDoctorFormProps } from "@/types";

export const UserDashboardBecomeDoctorForm = ({
  userFullName,
  className,
}: UserDashboardBecomeDoctorFormProps) => {
  const {
    register,
    handleSubmit,
    errors,
    isSubmitting,
    serverError,
    successMessage,
    currentSpecialty,
    currentVisitFee,
    handleSpecialtyChange,
    handleVisitFeeChange,
  } = useBecomeDoctorForm();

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
        <UserDashboardBecomeDoctorAlerts
          serverError={serverError}
          successMessage={successMessage}
        />

        <form onSubmit={handleSubmit} className="flex flex-col gap-5" noValidate>
          <UserDashboardBecomeDoctorFields
            register={register}
            errors={errors}
            currentSpecialty={currentSpecialty}
            currentVisitFee={currentVisitFee}
            onSpecialtyChange={handleSpecialtyChange}
            onVisitFeeChange={handleVisitFeeChange}
          />

          <Button type="submit" isLoading={isSubmitting} className="w-full mt-2">
            ثبت اطلاعات و فعال‌سازی پنل پزشک
          </Button>
        </form>
      </CardContent>
    </Card>
  );
};
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { LuCheck, LuCircleAlert } from "react-icons/lu";
import { Button } from "@/components/ui";
import { updateUserProfileSchema } from "../../../schemas";
import { updateUserProfileAction } from "../../../actions";
import { UserProfilePersonalForm } from "./UserProfilePersonalForm";
import { UserProfileSecurityForm } from "./UserProfileSecurityForm";
import type { UserProfileFormProps, UserProfileFormData } from "@/types";

export const UserProfileForm = ({
  initialData,
  className,
}: UserProfileFormProps) => {
  const router = useRouter();
  const [serverError, setServerError] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting, isDirty },
  } = useForm<UserProfileFormData>({
    resolver: zodResolver(updateUserProfileSchema),
    defaultValues: {
      name: initialData?.name || "",
      lastName: initialData?.lastName || "",
      email: initialData?.email || "",
      currentPassword: "",
      newPassword: "",
      confirmNewPassword: "",
    },
  });

  const onSubmit = async (data: UserProfileFormData) => {
    setServerError(null);
    setSuccessMessage(null);

    const res = await updateUserProfileAction(data);

    if (!res.success) {
      setServerError(res.message ?? "خطایی در به‌روزرسانی اطلاعات رخ داد.");
      return;
    }

    setSuccessMessage(res.message ?? "اطلاعات حساب کاربری با موفقیت به‌روزرسانی شد.");
    reset({
      name: res.data?.name ?? data.name,
      lastName: res.data?.lastName ?? data.lastName,
      email: res.data?.email ?? data.email,
      currentPassword: "",
      newPassword: "",
      confirmNewPassword: "",
    });
    router.refresh();
  };

  return (
    <div className={className} dir="rtl">
      {serverError && (
        <div className="flex items-center gap-2.5 p-3.5 mb-6 rounded-2xl bg-rose-50 border border-rose-200 text-rose-700 text-xs font-medium">
          <LuCircleAlert className="size-4 shrink-0 text-rose-600" />
          <span>{serverError}</span>
        </div>
      )}

      {successMessage && (
        <div className="flex items-center gap-2.5 p-3.5 mb-6 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-700 text-xs font-medium">
          <LuCheck className="size-4 shrink-0 text-emerald-600" />
          <span>{successMessage}</span>
        </div>
      )}

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        <UserProfilePersonalForm
          register={register}
          errors={errors}
          userPhone={initialData?.phone || ""}
        />

        <UserProfileSecurityForm
          register={register}
          errors={errors}
        />

        <div className="flex items-center justify-end pt-2">
          <Button
            type="submit"
            isLoading={isSubmitting}
            disabled={isSubmitting || !isDirty}
            className="w-full sm:w-auto px-8"
          >
            ذخیره تغییرات حساب کاربری
          </Button>
        </div>
      </form>
    </div>
  );
};

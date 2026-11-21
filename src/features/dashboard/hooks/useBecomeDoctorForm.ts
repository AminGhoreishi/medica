"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { becomeDoctorSchema } from "../schemas";
import { becomeDoctorAction } from "../actions";
import { toEnglishDigits } from "@/utils";
import type { BecomeDoctorFormData, UseBecomeDoctorFormReturn } from "@/types";

export const useBecomeDoctorForm = (): UseBecomeDoctorFormReturn => {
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
  const currentSpecialty =
    useWatch({ control, name: "specialtySlug" }) ?? "cardiology";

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

  const handleSpecialtyChange = (val: string) => {
    setValue("specialtySlug", val, {
      shouldValidate: true,
      shouldDirty: true,
    });
  };

  const onSubmit = async (data: BecomeDoctorFormData) => {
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

  return {
    register,
    handleSubmit: handleSubmit(onSubmit),
    errors,
    isSubmitting,
    serverError,
    successMessage,
    currentSpecialty,
    currentVisitFee,
    handleSpecialtyChange,
    handleVisitFeeChange,
  };
};
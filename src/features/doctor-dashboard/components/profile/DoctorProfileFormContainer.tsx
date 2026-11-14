"use client";

import { useState } from "react";
import { useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { LuCircleAlert, LuCircleCheck } from "react-icons/lu";
import { DoctorProfileHeader } from "./DoctorProfileHeader";
import { DoctorProfileBioForm } from "./DoctorProfileBioForm";
import { DoctorProfileOfficeForm } from "./DoctorProfileOfficeForm";
import { DoctorProfileGalleryManager } from "./DoctorProfileGalleryManager";
import { doctorProfileSchema } from "../../schemas";
import { updateDoctorProfileAction } from "../../actions";
import type {
  DoctorProfileFormContainerProps,
  DoctorProfileFormData,
  DoctorProfileGalleryItem,
} from "@/types";

const DEFAULT_PROFILE_VALUES: DoctorProfileFormData = {
  bioSummary: "",
  bioFull: "",
  phone: "",
  address: "",
  visitFee: 0,
  galleryImages: [],
};

export const DoctorProfileFormContainer = ({
  initialData,
  className,
}: DoctorProfileFormContainerProps) => {
  const [successMessage, setSuccessMessage] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    setValue,
    control,
    formState: { errors, isSubmitting },
  } = useForm<DoctorProfileFormData>({
    resolver: zodResolver(doctorProfileSchema),
    defaultValues: {
      ...DEFAULT_PROFILE_VALUES,
      ...initialData,
    },
  });

  const galleryImages = useWatch({ control, name: "galleryImages" }) ?? [];
  const currentVisitFee = useWatch({ control, name: "visitFee" }) ?? 0;

  const handleAddImage = (url: string, title?: string) => {
    const newItem: DoctorProfileGalleryItem = {
      id: `gallery-${Date.now()}`,
      url,
      title,
    };
    setValue("galleryImages", [...galleryImages, newItem], {
      shouldDirty: true,
      shouldValidate: true,
    });
  };

  const handleRemoveImage = (id: string) => {
    setValue(
      "galleryImages",
      galleryImages.filter((img) => img.id !== id),
      { shouldDirty: true, shouldValidate: true }
    );
  };

  const onSubmit = async (data: DoctorProfileFormData) => {
    setSuccessMessage(null);
    setErrorMessage(null);

    const result = await updateDoctorProfileAction(data);

    if (!result.success) {
      setErrorMessage(result.message || "خطایی در ذخیره اطلاعات رخ داد.");
      return;
    }

    setSuccessMessage(result.message || "اطلاعات با موفقیت ذخیره شد.");
  };

  return (
    <div className={`flex flex-col gap-6 max-w-4xl mx-auto pb-10 ${className ?? ""}`}>
      <DoctorProfileHeader
        isSaving={isSubmitting}
        formId="doctor-profile-form"
      />

      {successMessage && (
        <div className="flex items-center gap-2 p-3.5 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs sm:text-sm font-medium">
          <LuCircleCheck className="w-5 h-5 text-emerald-600 shrink-0" />
          <span>{successMessage}</span>
        </div>
      )}

      {errorMessage && (
        <div className="flex items-center gap-2 p-3.5 rounded-2xl bg-rose-50 border border-rose-200 text-rose-800 text-xs sm:text-sm font-medium">
          <LuCircleAlert className="w-5 h-5 text-rose-600 shrink-0" />
          <span>{errorMessage}</span>
        </div>
      )}

      <form
        id="doctor-profile-form"
        onSubmit={handleSubmit(onSubmit)}
        className="flex flex-col gap-6"
        noValidate
      >
        <DoctorProfileBioForm register={register} errors={errors} />

        <DoctorProfileOfficeForm
          register={register}
          errors={errors}
          currentVisitFee={Number(currentVisitFee) || 0}
        />

        <DoctorProfileGalleryManager
          images={galleryImages}
          onAddImage={handleAddImage}
          onRemoveImage={handleRemoveImage}
        />
      </form>
    </div>
  );
};

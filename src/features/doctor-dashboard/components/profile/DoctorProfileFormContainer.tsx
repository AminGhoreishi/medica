"use client";

import { useState } from "react";
import { DoctorProfileHeader } from "./DoctorProfileHeader";
import { DoctorProfileBioForm } from "./DoctorProfileBioForm";
import { DoctorProfileOfficeForm } from "./DoctorProfileOfficeForm";
import { DoctorProfileGalleryManager } from "./DoctorProfileGalleryManager";
import { LuCircleCheck } from "react-icons/lu";
import type {
  DoctorProfileFormContainerProps,
  DoctorProfileFormData,
  DoctorProfileGalleryItem,
} from "@/types";

const INITIAL_PROFILE_DATA: DoctorProfileFormData = {
  bioSummary: "روانپزشک و متخصص اعصاب و روان با بیش از ۱۰ سال سابقه درمان اختلالات خواب، استرس و اضطراب.",
  bioFull: "فارغ‌التحصیل از دانشگاه علوم پزشکی تهران، دارای بورد تخصصی اعصاب و روان، عضو انجمن روانپزشکان ایران، مشاور تخصصی اختلالات بالینی و مؤلف کتاب‌های راهنمای سلامت روان.",
  phone: "۰۲۱-۸۸۸۸۱۲۳۴",
  address: "تهران، خیابان ولیعصر، نرسیده به میدان ونک، کوچه بیست و یکم، پلاک ۱۰، ساختمان پزشکان شفا، طبقه ۳",
  visitFee: 500000,
  galleryImages: [
    { id: "img-1", url: "/images/doctor-office.png", title: "مطب دکتر" },
    { id: "img-2", url: "/images/doctor-cert.png", title: "سالن انتظار" },
    { id: "img-3", url: "/images/doctor-room.png", title: "اتاق ویزیت" },
  ],
};

export const DoctorProfileFormContainer = ({
  initialData,
  className,
}: DoctorProfileFormContainerProps) => {
  const [formData, setFormData] = useState<DoctorProfileFormData>({
    ...INITIAL_PROFILE_DATA,
    ...initialData,
  });
  const [isSaving, setIsSaving] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  const handleFieldChange = (field: keyof DoctorProfileFormData, value: unknown) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleAddImage = (url: string, title?: string) => {
    const newItem: DoctorProfileGalleryItem = {
      id: `gallery-${Date.now()}`,
      url,
      title,
    };
    setFormData((prev) => ({
      ...prev,
      galleryImages: [...prev.galleryImages, newItem],
    }));
  };

  const handleRemoveImage = (id: string) => {
    setFormData((prev) => ({
      ...prev,
      galleryImages: prev.galleryImages.filter((img) => img.id !== id),
    }));
  };

  const handleSave = () => {
    setIsSaving(true);
    setTimeout(() => {
      setIsSaving(false);
      setShowSuccess(true);
      setTimeout(() => setShowSuccess(false), 3000);
    }, 700);
  };

  return (
    <div className={`flex flex-col gap-6 max-w-4xl mx-auto pb-10 ${className ?? ""}`}>
      <DoctorProfileHeader isSaving={isSaving} onSave={handleSave} />

      {showSuccess && (
        <div className="flex items-center gap-2 p-3.5 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs sm:text-sm font-medium animate-fadeIn">
          <LuCircleCheck className="w-5 h-5 text-emerald-600 shrink-0" />
          <span>تغییرات پروفایل و مطب با موفقیت ذخیره شد.</span>
        </div>
      )}

      <DoctorProfileBioForm
        bioSummary={formData.bioSummary}
        bioFull={formData.bioFull}
        onChange={handleFieldChange}
      />

      <DoctorProfileOfficeForm
        phone={formData.phone}
        address={formData.address}
        visitFee={formData.visitFee}
        onChange={handleFieldChange}
      />

      <DoctorProfileGalleryManager
        images={formData.galleryImages}
        onAddImage={handleAddImage}
        onRemoveImage={handleRemoveImage}
      />
    </div>
  );
};

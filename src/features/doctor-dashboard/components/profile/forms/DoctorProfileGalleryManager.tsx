"use client";

import { useState } from "react";
import Image from "next/image";
import { LuImages, LuPlus, LuTrash2 } from "react-icons/lu";
import type { DoctorProfileGalleryManagerProps } from "@/types";

export const DoctorProfileGalleryManager = ({
  images,
  onAddImage,
  onRemoveImage,
  className,
}: DoctorProfileGalleryManagerProps) => {
  const [newUrl, setNewUrl] = useState("");
  const [newTitle, setNewTitle] = useState("");

  const handleAdd = () => {
    if (!newUrl.trim()) {
      return;
    }
    onAddImage(newUrl.trim(), newTitle.trim() || undefined);
    setNewUrl("");
    setNewTitle("");
  };

  return (
    <div
      className={`rounded-2xl border border-slate-100 bg-white p-5 sm:p-6 shadow-2xs flex flex-col gap-4 ${
        className ?? ""
      }`}
      dir="rtl"
    >
      <div className="flex items-center gap-2 text-slate-800 font-bold text-sm sm:text-base border-b border-slate-100 pb-3">
        <LuImages className="w-5 h-5 text-blue-600" />
        <h2>تصاویر گالری مطب و کلینیک</h2>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3 sm:gap-4">
        {images.map((img) => (
          <div
            key={img.id}
            className="group relative aspect-4/3 rounded-xl overflow-hidden border border-slate-200 bg-slate-50"
          >
            <Image
              src={img.url}
              alt={img.title || "عکس مطب"}
              fill
              sizes="(max-width: 640px) 50vw, 25vw"
              className="object-cover transition-transform duration-200 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center p-2">
              <button
                type="button"
                onClick={() => onRemoveImage(img.id)}
                className="p-2 rounded-lg bg-rose-600 text-white hover:bg-rose-700 transition-colors cursor-pointer shadow-xs"
                title="حذف تصویر"
              >
                <LuTrash2 className="w-4 h-4" />
              </button>
            </div>
            {img.title && (
              <span className="absolute bottom-1 right-1 left-1 bg-black/60 text-white text-[10px] px-1.5 py-0.5 rounded truncate text-center">
                {img.title}
              </span>
            )}
          </div>
        ))}
      </div>

      <div className="flex flex-col sm:flex-row gap-2.5 pt-2 border-t border-slate-100">
        <input
          type="text"
          dir="ltr"
          value={newUrl}
          onChange={(e) => setNewUrl(e.target.value)}
          placeholder="آدرس تصویر (URL: /images/...)"
          className="flex-1 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs sm:text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
        />
        <input
          type="text"
          value={newTitle}
          onChange={(e) => setNewTitle(e.target.value)}
          placeholder="عنوان تصویر (اختیاری)"
          className="sm:w-44 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs sm:text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
        />
        <button
          type="button"
          onClick={handleAdd}
          className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-xl bg-blue-50 border border-blue-200 text-blue-600 text-xs sm:text-sm font-semibold hover:bg-blue-100 transition-colors cursor-pointer"
        >
          <LuPlus className="w-4 h-4" />
          <span>افزودن عکس</span>
        </button>
      </div>
    </div>
  );
};


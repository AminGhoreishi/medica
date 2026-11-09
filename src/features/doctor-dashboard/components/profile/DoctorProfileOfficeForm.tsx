"use client";

import { LuBuilding2, LuPhone, LuCoins, LuMapPin } from "react-icons/lu";
import { formatNumber } from "@/utils";
import type { DoctorProfileOfficeFormProps } from "@/types";

export const DoctorProfileOfficeForm = ({
  phone,
  address,
  visitFee,
  onChange,
  className,
}: DoctorProfileOfficeFormProps) => {
  return (
    <div
      className={`rounded-2xl border border-slate-100 bg-white p-5 sm:p-6 shadow-2xs flex flex-col gap-4 ${
        className ?? ""
      }`}
      dir="rtl"
    >
      <div className="flex items-center gap-2 text-slate-800 font-bold text-sm sm:text-base border-b border-slate-100 pb-3">
        <LuBuilding2 className="w-5 h-5 text-blue-600" />
        <h2>اطلاعات مطب و تعرفه نوبت</h2>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="flex flex-col gap-1.5">
          <label className="text-xs font-semibold text-slate-700 flex items-center gap-1.5">
            <LuPhone className="w-3.5 h-3.5 text-slate-400" />
            شماره تماس مطب
          </label>
          <input
            type="text"
            dir="ltr"
            value={phone}
            onChange={(e) => onChange("phone", e.target.value)}
            placeholder="۰۲۱-۸۸۸۸۸۸۸۸"
            className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-xs sm:text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
          />
        </div>

        <div className="flex flex-col gap-1.5">
          <label className="text-xs font-semibold text-slate-700 flex items-center gap-1.5">
            <LuCoins className="w-3.5 h-3.5 text-slate-400" />
            هزینه ویزیت پایه (تومان)
          </label>
          <div className="relative">
            <input
              type="number"
              dir="ltr"
              value={visitFee || ""}
              onChange={(e) => onChange("visitFee", Number(e.target.value) || 0)}
              placeholder="مثال: ۵۰۰۰۰۰"
              className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-xs sm:text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
            />
            {visitFee > 0 && (
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-[11px] text-slate-400 font-mono pointer-events-none">
                {formatNumber(visitFee)} تومان
              </span>
            )}
          </div>
        </div>
      </div>

      <div className="flex flex-col gap-1.5">
        <label className="text-xs font-semibold text-slate-700 flex items-center gap-1.5">
          <LuMapPin className="w-3.5 h-3.5 text-slate-400" />
          نشانی دقیق مطب
        </label>
        <textarea
          rows={2}
          value={address}
          onChange={(e) => onChange("address", e.target.value)}
          placeholder="تهران، خیابان ولیعصر، بالاتر از میدان ونک، کوچه نگار، پلاک ۱۰، واحد ۴"
          className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-xs sm:text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 leading-relaxed"
        />
      </div>
    </div>
  );
};


"use client";

import { useState, useTransition } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  LuStar,
  LuMapPin,
  LuCalendar,
  LuStethoscope,
  LuTrash2,
  LuLoader,
} from "react-icons/lu";
import { removeUserBookmarkAction } from "../../../actions/dashboard.actions";
import type { UserDashboardBookmarkCardProps } from "@/types";

export const UserDashboardBookmarkCard = ({
  doctor,
  className,
}: UserDashboardBookmarkCardProps) => {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  const [isRemoved, setIsRemoved] = useState(false);

  const handleRemove = () => {
    if (isPending || isRemoved) {
      return;
    }

    startTransition(async () => {
      setIsRemoved(true);
      const result = await removeUserBookmarkAction(doctor.id);
      if (!result.success) {
        setIsRemoved(false);
      } else {
        router.refresh();
      }
    });
  };

  if (isRemoved) {
    return null;
  }

  return (
    <div
      className={`p-5 rounded-2xl border border-slate-100 bg-white hover:border-cyan-200/80 hover:shadow-xs transition-all flex flex-col justify-between relative group ${
        className ?? ""
      }`}
    >
      <div>
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="relative w-14 h-14 rounded-2xl overflow-hidden bg-slate-50 border border-slate-100 shrink-0">
              {doctor.avatarUrl ? (
                <Image
                  src={doctor.avatarUrl}
                  alt={doctor.name}
                  fill
                  className="object-cover object-top"
                  sizes="56px"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center text-slate-400">
                  <LuStethoscope className="w-7 h-7" />
                </div>
              )}
            </div>

            <div className="min-w-0">
              <Link
                href={`/doctor/${doctor.slug}`}
                className="text-sm font-bold text-slate-800 hover:text-[#0096a6] transition-colors truncate block"
              >
                {doctor.name}
              </Link>
              <p className="text-xs text-slate-500 font-medium truncate mt-0.5">
                {doctor.specialty}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={handleRemove}
            disabled={isPending}
            aria-label="حذف از نشان‌ها"
            title="حذف از نشان‌ها"
            className="p-2 rounded-xl text-slate-400 hover:text-rose-500 hover:bg-rose-50 transition-all cursor-pointer disabled:opacity-50"
          >
            {isPending ? (
              <LuLoader className="w-4 h-4 animate-spin text-rose-500" />
            ) : (
              <LuTrash2 className="w-4 h-4" />
            )}
          </button>
        </div>

        <div className="flex items-center justify-between mt-4 pt-3.5 border-t border-slate-100 text-xs text-slate-500">
          <div className="flex items-center gap-1.5 text-amber-500 font-bold">
            <LuStar className="w-3.5 h-3.5 fill-amber-400" />
            <span>{doctor.rating}</span>
          </div>

          <div className="flex items-center gap-1 text-slate-400 truncate max-w-[150px]">
            <LuMapPin className="w-3.5 h-3.5 shrink-0" />
            <span className="truncate">{doctor.location}</span>
          </div>
        </div>

        <div className="flex items-center gap-1.5 mt-2.5 text-xs text-emerald-600 font-medium">
          <LuCalendar className="w-3.5 h-3.5 shrink-0" />
          <span>{doctor.nextAvailable}</span>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-2 mt-5 pt-3 border-t border-slate-50">
        <Link
          href={`/doctor/${doctor.slug}`}
          className="inline-flex items-center justify-center py-2.5 px-3 rounded-xl border border-slate-200 text-slate-700 hover:bg-slate-50 text-xs font-semibold transition-colors text-center"
        >
          مشاهده پروفایل
        </Link>
        <Link
          href={`/doctor/${doctor.slug}#booking`}
          className="inline-flex items-center justify-center py-2.5 px-3 rounded-xl bg-[#0096a6] hover:bg-[#008394] text-white text-xs font-semibold transition-colors text-center shadow-xs"
        >
          دریافت نوبت
        </Link>
      </div>
    </div>
  );
};

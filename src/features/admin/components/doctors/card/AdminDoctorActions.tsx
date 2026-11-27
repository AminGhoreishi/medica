"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { LuCheck, LuEye, LuShieldAlert } from "react-icons/lu";
import { Button } from "@/components/ui";
import { toggleDoctorVerificationAction } from "../../../actions";
import { cn } from "@/lib/utils";
import type { AdminDoctorActionsProps } from "@/types";

export const AdminDoctorActions = ({
  doctorId,
  isVerified,
  doctorSlug,
  onSuccess,
  className,
}: AdminDoctorActionsProps) => {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  const [actionError, setActionError] = useState<string | null>(null);

  const handleToggle = () => {
    setActionError(null);
    startTransition(async () => {
      const res = await toggleDoctorVerificationAction(doctorId);
      if (!res.success) {
        setActionError(res.message ?? "خطایی در تغییر وضعیت رخ داد.");
        return;
      }
      router.refresh();
      onSuccess?.();
    });
  };

  return (
    <div className={cn("mt-4 pt-4 border-t border-slate-100 space-y-3", className)}>
      {actionError && (
        <p className="text-xs text-rose-600 bg-rose-50 border border-rose-200 p-2 rounded-xl font-medium">
          {actionError}
        </p>
      )}

      <div className="flex items-center justify-end gap-2.5">
        <Link
          href={`/doctor/${doctorSlug}`}
          target="_blank"
          className="inline-flex items-center justify-center gap-1.5 h-8.5 rounded-lg px-3 text-xs font-semibold border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 active:bg-slate-100 transition-all duration-150"
        >
          <LuEye className="size-3.5" />
          مشاهده پروفایل
        </Link>

        {isVerified ? (
          <Button
            type="button"
            variant="outline"
            size="sm"
            isLoading={isPending}
            onClick={handleToggle}
            className="text-amber-600 hover:text-amber-700 hover:bg-amber-50 border-amber-200"
          >
            <LuShieldAlert className="size-3.5 ml-1" />
            تعلیق پزشک
          </Button>
        ) : (
          <Button
            type="button"
            size="sm"
            isLoading={isPending}
            onClick={handleToggle}
            className="bg-emerald-600 hover:bg-emerald-700 text-white"
          >
            <LuCheck className="size-3.5 ml-1" />
            فعال‌سازی پزشک
          </Button>
        )}
      </div>
    </div>
  );
};

"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { LuCheck, LuX } from "react-icons/lu";
import { Button } from "@/components/ui";
import {
  approveDoctorApplicationAction,
  rejectDoctorApplicationAction,
} from "../../../actions";
import { cn } from "@/lib/utils";
import type { AdminDoctorApplicationActionsProps } from "@/types";

export const AdminDoctorApplicationActions = ({
  applicationId,
  onSuccess,
  className,
}: AdminDoctorApplicationActionsProps) => {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  const [actionError, setActionError] = useState<string | null>(null);

  const handleApprove = () => {
    setActionError(null);
    startTransition(async () => {
      const res = await approveDoctorApplicationAction(applicationId);
      if (!res.success) {
        setActionError(res.message ?? "خطایی در تایید درخواست رخ داد.");
        return;
      }
      router.refresh();
      onSuccess?.();
    });
  };

  const handleReject = () => {
    setActionError(null);
    startTransition(async () => {
      const res = await rejectDoctorApplicationAction(applicationId);
      if (!res.success) {
        setActionError(res.message ?? "خطایی در رد درخواست رخ داد.");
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
        <Button
          type="button"
          variant="outline"
          size="sm"
          isLoading={isPending}
          onClick={handleReject}
          className="text-rose-600 hover:text-rose-700 hover:bg-rose-50 border-rose-200"
        >
          <LuX className="size-3.5 ml-1" />
          رد درخواست
        </Button>

        <Button
          type="button"
          size="sm"
          isLoading={isPending}
          onClick={handleApprove}
          className="bg-emerald-600 hover:bg-emerald-700 text-white"
        >
          <LuCheck className="size-3.5 ml-1" />
          تأیید و ارتقا به پزشک
        </Button>
      </div>
    </div>
  );
};
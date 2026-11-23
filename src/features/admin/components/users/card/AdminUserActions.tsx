"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { LuUserCog, LuCheck } from "react-icons/lu";
import { updateUserRoleAction } from "../../../actions";
import { cn } from "@/lib/utils";
import type { AdminUserActionsProps, UserRole } from "@/types";

const ROLE_OPTIONS: readonly { value: UserRole; label: string }[] = [
  { value: "user", label: "کاربر عادی" },
  { value: "doctor", label: "پزشک" },
  { value: "admin", label: "مدیر ارشد" },
];

export const AdminUserActions = ({
  userId,
  currentRole,
  isSelf = false,
  onSuccess,
  className,
}: AdminUserActionsProps) => {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  const [actionError, setActionError] = useState<string | null>(null);

  const handleRoleChange = (newRole: UserRole) => {
    if (newRole === currentRole || isSelf) {
      return;
    }

    setActionError(null);
    startTransition(async () => {
      const res = await updateUserRoleAction({ userId, role: newRole });
      if (!res.success) {
        setActionError(res.message ?? "خطایی در تغییر نقش کاربر رخ داد.");
        return;
      }
      router.refresh();
      onSuccess?.();
    });
  };

  return (
    <div className={cn("mt-4 pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3", className)}>
      {actionError && (
        <p className="w-full text-xs text-rose-600 bg-rose-50 border border-rose-200 p-2 rounded-xl font-medium">
          {actionError}
        </p>
      )}

      <div className="flex items-center gap-2 text-xs text-slate-500">
        <LuUserCog className="size-4 text-slate-400" />
        <span>تغییر سطح دسترسی کاربر:</span>
      </div>

      <div className="flex items-center gap-2">
        {isSelf ? (
          <span className="text-xs text-slate-400 bg-slate-100 px-3 py-1.5 rounded-xl font-medium">
            حساب کاربری جاری (غیرقابل تغییر)
          </span>
        ) : (
          <div className="flex items-center gap-1.5">
            {ROLE_OPTIONS.map((opt) => {
              const isCurrent = opt.value === currentRole;
              return (
                <button
                  key={opt.value}
                  type="button"
                  disabled={isPending || isCurrent}
                  onClick={() => handleRoleChange(opt.value)}
                  className={cn(
                    "inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer disabled:cursor-not-allowed",
                    isCurrent
                      ? "bg-slate-900 text-white shadow-xs"
                      : "bg-slate-100 text-slate-600 hover:bg-slate-200 active:bg-slate-300"
                  )}
                >
                  {isCurrent && <LuCheck className="size-3" />}
                  <span>{opt.label}</span>
                </button>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};

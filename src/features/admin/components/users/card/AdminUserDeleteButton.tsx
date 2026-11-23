"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { LuTrash2, LuTriangleAlert } from "react-icons/lu";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
  Button,
} from "@/components/ui";
import { deleteUserAction } from "../../../actions";
import { cn } from "@/lib/utils";
import type { AdminUserDeleteButtonProps } from "@/types";

export const AdminUserDeleteButton = ({
  userId,
  userName,
  isSelf = false,
  onSuccess,
  className,
}: AdminUserDeleteButtonProps) => {
  const router = useRouter();
  const [isOpen, setIsOpen] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

  if (isSelf) {
    return null;
  }

  const handleDelete = () => {
    setError(null);
    startTransition(async () => {
      const res = await deleteUserAction(userId);
      if (!res.success) {
        setError(res.message ?? "خطایی در حذف کاربر رخ داد.");
        return;
      }
      setIsOpen(false);
      router.refresh();
      onSuccess?.();
    });
  };

  return (
    <>
      <button
        type="button"
        onClick={() => setIsOpen(true)}
        className={cn(
          "inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold text-rose-600 hover:text-rose-700 bg-rose-50 hover:bg-rose-100 border border-rose-200 transition-colors cursor-pointer",
          className
        )}
        aria-label={`حذف کاربر ${userName}`}
      >
        <LuTrash2 className="size-3.5" />
        <span>حذف</span>
      </button>

      <Dialog open={isOpen} onOpenChange={setIsOpen}>
        <DialogContent className="sm:max-w-md" dir="rtl">
          <DialogHeader>
            <div className="flex items-center gap-2.5 mb-1">
              <div className="size-10 rounded-2xl bg-rose-50 text-rose-600 flex items-center justify-center shrink-0">
                <LuTriangleAlert className="size-5" />
              </div>
              <DialogTitle className="text-base font-bold text-slate-800">
                تأیید حذف کاربر
              </DialogTitle>
            </div>
            <DialogDescription className="text-xs text-slate-500 leading-relaxed">
              آیا از حذف حساب کاربری <strong className="text-slate-800 font-bold">{userName}</strong> اطمینان دارید؟ این عملیات غیرقابل بازگشت است و دسترسی کاربر به سامانه به‌طور کامل لغو خواهد شد.
            </DialogDescription>
          </DialogHeader>

          {error && (
            <p className="text-xs text-rose-600 bg-rose-50 border border-rose-200 p-2.5 rounded-xl font-medium">
              {error}
            </p>
          )}

          <DialogFooter className="flex items-center justify-end gap-2 mt-4">
            <Button
              type="button"
              variant="outline"
              size="sm"
              disabled={isPending}
              onClick={() => setIsOpen(false)}
            >
              انصراف
            </Button>
            <Button
              type="button"
              variant="destructive"
              size="sm"
              isLoading={isPending}
              onClick={handleDelete}
            >
              <LuTrash2 className="size-3.5 ml-1" />
              حذف قطعی کاربر
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
};

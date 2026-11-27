"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { LuClock, LuCircleX, LuTrash2, LuCircleCheck } from "react-icons/lu";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  CardFooter,
  Button,
} from "@/components/ui";
import { UserDashboardApplicationDetails } from "./UserDashboardApplicationDetails";
import { cancelDoctorApplicationAction } from "../../../actions";
import type { UserDashboardApplicationStatusCardProps } from "@/types";

export const UserDashboardApplicationStatusCard = ({
  application,
  className,
}: UserDashboardApplicationStatusCardProps) => {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  const [error, setError] = useState<string | null>(null);

  const isRejected = application.status === "rejected";

  const handleCancel = () => {
    setError(null);
    startTransition(async () => {
      const res = await cancelDoctorApplicationAction(application.id);
      if (!res.success) {
        setError(res.message ?? "خطایی در لغو درخواست رخ داد.");
        return;
      }
      router.refresh();
    });
  };

  return (
    <Card
      className={`max-w-3xl mx-auto border-2 ${
        isRejected ? "border-rose-200" : "border-amber-200"
      } ${className ?? ""}`}
      dir="rtl"
    >
      <CardHeader>
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-center gap-3">
            <div
              className={`size-12 rounded-2xl flex items-center justify-center shrink-0 ${
                isRejected ? "bg-rose-50 text-rose-600" : "bg-amber-50 text-amber-600"
              }`}
            >
              {isRejected ? (
                <LuCircleX className="size-6" />
              ) : (
                <LuClock className="size-6 animate-pulse" />
              )}
            </div>
            <div className="flex flex-col gap-1">
              <CardTitle>
                {isRejected
                  ? "درخواست عضویت پزشک تایید نشد"
                  : "درخواست عضویت شما در حال بررسی است"}
              </CardTitle>
              <CardDescription>
                {isRejected
                  ? application.rejectionReason || "مدارک یا کد نظام پزشکی وارد شده تایید نشد."
                  : "اطلاعات شما ثبت شده و توسط کارشناسان پشتیبانی و احراز هویت در دست بررسی است."}
              </CardDescription>
            </div>
          </div>
          <span
            className={`px-3 py-1 rounded-full text-xs font-bold border shrink-0 ${
              isRejected
                ? "bg-rose-50 text-rose-700 border-rose-200"
                : "bg-amber-50 text-amber-700 border-amber-200"
            }`}
          >
            {isRejected ? "رد شده" : "در انتظار بررسی"}
          </span>
        </div>
      </CardHeader>

      <CardContent className="space-y-4">
        <UserDashboardApplicationDetails application={application} />

        {error && (
          <p className="text-xs text-rose-600 bg-rose-50 border border-rose-200 p-2.5 rounded-xl font-medium">
            {error}
          </p>
        )}
      </CardContent>

      <CardFooter className="flex items-center justify-between border-t border-slate-100 pt-4 sm:pt-4">
        <span className="text-[11px] text-slate-400 flex items-center gap-1">
          <LuCircleCheck className="size-3.5 text-teal-600" />
          نتیجه بررسی از طریق پیامک اطلاع‌رسانی می‌شود
        </span>

        <Button
          type="button"
          variant="outline"
          size="sm"
          isLoading={isPending}
          onClick={handleCancel}
          className="text-rose-600 hover:text-rose-700 hover:bg-rose-50 border-rose-200"
        >
          <LuTrash2 className="size-3.5 ml-1.5" />
          {isRejected ? "حذف و ثبت مجدد" : "لغو و حذف درخواست"}
        </Button>
      </CardFooter>
    </Card>
  );
};

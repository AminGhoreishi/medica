"use client";

import { useEffect } from "react";
import { ErrorView } from "@/components/layout/ErrorView";
import type { AppErrorProps } from "@/types";

export default function AdminError({ error, reset }: AppErrorProps) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <ErrorView
      title="خطا در بارگذاری بخش مدیریت"
      description="در دریافت اطلاعات پنل مدیریت خطایی رخ داد. می‌توانید مجدداً تلاش کنید یا به پیشخوان مدیریت بازگردید."
      digest={error.digest}
      homeHref="/admin"
      homeLabel="پیشخوان مدیریت"
      onReset={reset}
      className="min-h-[55vh]"
    />
  );
}

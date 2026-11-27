"use client";

import { useEffect } from "react";
import { ErrorView } from "@/components/layout/ErrorView";
import type { AppErrorProps } from "@/types";

export default function DashboardError({ error, reset }: AppErrorProps) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <ErrorView
      title="خطا در بارگذاری داشبورد کاربری"
      description="در دریافت اطلاعات حساب کاربری خطایی رخ داد. لطفاً دوباره تلاش کنید."
      digest={error.digest}
      homeHref="/dashboard"
      homeLabel="پیشخوان کاربری"
      onReset={reset}
      className="min-h-[55vh]"
    />
  );
}

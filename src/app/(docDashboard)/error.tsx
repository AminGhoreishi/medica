"use client";

import { useEffect } from "react";
import { ErrorView } from "@/components/layout/ErrorView";
import type { AppErrorProps } from "@/types";

export default function DoctorDashboardError({ error, reset }: AppErrorProps) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <ErrorView
      title="خطا در بارگذاری پنل پزشک"
      description="در دریافت اطلاعات پنل پزشک خطایی رخ داد. لطفاً دوباره تلاش کنید."
      digest={error.digest}
      homeHref="/doctor-dashboard"
      homeLabel="پنل پزشک"
      onReset={reset}
      className="min-h-[55vh]"
    />
  );
}

"use client";

import { useEffect, useState, useCallback } from "react";
import { useSearchParams } from "next/navigation";
import type {
  ApiResponse,
  UseUserAppointmentsReturn,
  UserDashboardAppointmentsData,
  UserDashboardAppointmentsFilter,
} from "@/types";

export const useUserAppointments = (): UseUserAppointmentsReturn => {
  const searchParams = useSearchParams();
  const rawStatus = searchParams.get("status");
  const activeFilter: UserDashboardAppointmentsFilter =
    rawStatus === "confirmed" || rawStatus === "completed" || rawStatus === "cancelled"
      ? rawStatus
      : "all";

  const currentPage = Math.max(1, parseInt(searchParams.get("page") ?? "1", 10) || 1);

  const [data, setData] = useState<UserDashboardAppointmentsData | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [refreshKey, setRefreshKey] = useState(0);

  const refresh = useCallback(() => {
    setRefreshKey((prev) => prev + 1);
  }, []);

  useEffect(() => {
    const controller = new AbortController();

    const fetchAppointments = async () => {
      try {
        setIsLoading(true);
        setError(null);

        const response = await fetch(
          `/api/dashboard/appointments?${searchParams.toString()}`,
          { signal: controller.signal }
        );

        if (!response.ok) {
          throw new Error("خطا در دریافت لیست نوبت‌ها");
        }

        const json: ApiResponse<UserDashboardAppointmentsData> = await response.json();

        if (json.success && json.data) {
          setData(json.data);
        } else {
          setError(json.message ?? "خطایی در دریافت اطلاعات رخ داد.");
        }
      } catch (err) {
        if ((err as Error).name !== "AbortError") {
          setError("خطا در برقراری ارتباط با سرور");
        }
      } finally {
        setIsLoading(false);
      }
    };

    fetchAppointments();

    return () => {
      controller.abort();
    };
  }, [searchParams, refreshKey]);

  return {
    data,
    isLoading,
    error,
    activeFilter,
    currentPage,
    refresh,
  };
};

"use client";

import { useEffect, useState, useCallback } from "react";
import { useSearchParams } from "next/navigation";
import type {
  AdminDoctorApplicationsData,
  AdminDoctorApplicationsFilterStatus,
  ApiResponse,
  UseAdminDoctorApplicationsReturn,
} from "@/types";

export const useAdminDoctorApplications = (): UseAdminDoctorApplicationsReturn => {
  const searchParams = useSearchParams();
  const rawStatus = searchParams.get("status");
  const activeFilter: AdminDoctorApplicationsFilterStatus =
    rawStatus === "pending" || rawStatus === "approved" || rawStatus === "rejected"
      ? rawStatus
      : "all";

  const [data, setData] = useState<AdminDoctorApplicationsData | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [refreshKey, setRefreshKey] = useState(0);

  const refresh = useCallback(() => {
    setRefreshKey((prev) => prev + 1);
  }, []);

  useEffect(() => {
    const controller = new AbortController();

    const fetchApplications = async () => {
      try {
        setIsLoading(true);
        setError(null);

        const response = await fetch(
          `/api/admin/doctor-applications?${searchParams.toString()}`,
          { signal: controller.signal }
        );

        if (!response.ok) {
          throw new Error("خطا در دریافت لیست درخواست‌ها");
        }

        const json: ApiResponse<AdminDoctorApplicationsData> = await response.json();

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

    fetchApplications();

    return () => {
      controller.abort();
    };
  }, [searchParams, refreshKey]);

  return {
    data,
    isLoading,
    error,
    activeFilter,
    refresh,
  };
};

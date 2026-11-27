"use client";

import { useSearchParams } from "next/navigation";
import useSWR from "swr";
import type {
  AdminAppointmentsData,
  AdminAppointmentsFilterStatus,
  ApiResponse,
  UseAdminAppointmentsReturn,
} from "@/types";

const fetcher = async (url: string): Promise<ApiResponse<AdminAppointmentsData>> => {
  const res = await fetch(url);
  if (!res.ok) {
    throw new Error("خطا در دریافت لیست نوبت‌ها");
  }
  return res.json();
};

export const useAdminAppointments = (): UseAdminAppointmentsReturn => {
  const searchParams = useSearchParams();
  const rawStatus = searchParams.get("status");
  const activeFilter: AdminAppointmentsFilterStatus =
    rawStatus === "pending" ||
    rawStatus === "confirmed" ||
    rawStatus === "completed" ||
    rawStatus === "cancelled"
      ? rawStatus
      : "all";

  const query = searchParams.toString();
  const endpoint = query
    ? `/api/admin/appointments?${query}`
    : "/api/admin/appointments";

  const { data: response, error: swrError, isLoading, mutate } = useSWR<
    ApiResponse<AdminAppointmentsData>
  >(endpoint, fetcher, {
    revalidateOnFocus: true,
    keepPreviousData: true,
  });

  const errorMessage = swrError
    ? (swrError as Error).message || "خطا در برقراری ارتباط با سرور"
    : response && !response.success
    ? response.message || "خطایی در دریافت اطلاعات رخ داد."
    : null;

  return {
    data: response?.data ?? null,
    isLoading,
    error: errorMessage,
    activeFilter,
    refresh: () => {
      mutate();
    },
  };
};

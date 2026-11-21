"use client";

import { useSearchParams } from "next/navigation";
import useSWR from "swr";
import type {
  ApiResponse,
  UseUserAppointmentsReturn,
  UserDashboardAppointmentsData,
  UserDashboardAppointmentsFilter,
} from "@/types";

const fetcher = async (url: string): Promise<ApiResponse<UserDashboardAppointmentsData>> => {
  const res = await fetch(url);
  if (!res.ok) {
    throw new Error("خطا در دریافت لیست نوبت‌ها");
  }
  return res.json();
};

export const useUserAppointments = (): UseUserAppointmentsReturn => {
  const searchParams = useSearchParams();
  const rawStatus = searchParams.get("status");
  const activeFilter: UserDashboardAppointmentsFilter =
    rawStatus === "confirmed" || rawStatus === "completed" || rawStatus === "cancelled"
      ? rawStatus
      : "all";

  const currentPage = Math.max(1, parseInt(searchParams.get("page") ?? "1", 10) || 1);

  const query = searchParams.toString();
  const endpoint = query ? `/api/dashboard/appointments?${query}` : "/api/dashboard/appointments";

  const { data: response, error: swrError, isLoading, mutate } = useSWR<
    ApiResponse<UserDashboardAppointmentsData>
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
    currentPage,
    refresh: () => {
      mutate();
    },
  };
};
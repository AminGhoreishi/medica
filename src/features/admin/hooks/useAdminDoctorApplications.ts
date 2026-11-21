"use client";

import { useSearchParams } from "next/navigation";
import useSWR from "swr";
import type {
  AdminDoctorApplicationsData,
  AdminDoctorApplicationsFilterStatus,
  ApiResponse,
  UseAdminDoctorApplicationsReturn,
} from "@/types";

const fetcher = async (url: string): Promise<ApiResponse<AdminDoctorApplicationsData>> => {
  const res = await fetch(url);
  if (!res.ok) {
    throw new Error("خطا در دریافت لیست درخواست‌ها");
  }
  return res.json();
};

export const useAdminDoctorApplications = (): UseAdminDoctorApplicationsReturn => {
  const searchParams = useSearchParams();
  const rawStatus = searchParams.get("status");
  const activeFilter: AdminDoctorApplicationsFilterStatus =
    rawStatus === "pending" || rawStatus === "approved" || rawStatus === "rejected"
      ? rawStatus
      : "all";

  const query = searchParams.toString();
  const endpoint = query
    ? `/api/admin/doctor-applications?${query}`
    : "/api/admin/doctor-applications";

  const { data: response, error: swrError, isLoading, mutate } = useSWR<
    ApiResponse<AdminDoctorApplicationsData>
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
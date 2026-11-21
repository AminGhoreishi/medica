"use client";

import { useSearchParams } from "next/navigation";
import useSWR from "swr";
import type {
  AdminDoctorsData,
  AdminDoctorsFilterStatus,
  ApiResponse,
  UseAdminDoctorsReturn,
} from "@/types";

const fetcher = async (url: string): Promise<ApiResponse<AdminDoctorsData>> => {
  const res = await fetch(url);
  if (!res.ok) {
    throw new Error("خطا در دریافت لیست پزشکان");
  }
  return res.json();
};

export const useAdminDoctors = (): UseAdminDoctorsReturn => {
  const searchParams = useSearchParams();
  const rawStatus = searchParams.get("status");
  const activeFilter: AdminDoctorsFilterStatus =
    rawStatus === "verified" || rawStatus === "unverified"
      ? rawStatus
      : "all";

  const query = searchParams.toString();
  const endpoint = query
    ? `/api/admin/doctors?${query}`
    : "/api/admin/doctors";

  const { data: response, error: swrError, isLoading, mutate } = useSWR<
    ApiResponse<AdminDoctorsData>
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

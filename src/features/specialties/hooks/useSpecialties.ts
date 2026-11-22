"use client";

import { useSearchParams } from "next/navigation";
import useSWR from "swr";
import type {
  ApiResponse,
  MedicalSpecialtyItem,
  UseSpecialtiesReturn,
} from "@/types";

const fetcher = async (url: string): Promise<ApiResponse<MedicalSpecialtyItem[]>> => {
  const res = await fetch(url);
  if (!res.ok) {
    throw new Error("خطا در دریافت لیست تخصص‌ها");
  }
  return res.json();
};

export const useSpecialties = (
  fallbackData?: readonly MedicalSpecialtyItem[]
): UseSpecialtiesReturn => {
  const searchParams = useSearchParams();
  const query = searchParams.toString();
  const endpoint = query ? `/api/specialties?${query}` : "/api/specialties";

  const { data: response, error: swrError, isLoading, mutate } = useSWR<
    ApiResponse<MedicalSpecialtyItem[]>
  >(endpoint, fetcher, {
    fallbackData:
      fallbackData && !query
        ? { success: true, data: [...fallbackData] }
        : undefined,
    keepPreviousData: true,
    revalidateOnFocus: true,
    revalidateOnReconnect: true,
  });

  const errorMessage = swrError
    ? (swrError as Error).message || "خطا در برقراری ارتباط با سرور"
    : response && !response.success
    ? response.message || "خطایی در دریافت اطلاعات رخ داد."
    : null;

  return {
    specialties: response?.data ?? (query ? [] : fallbackData ?? []),
    isLoading,
    error: errorMessage,
    refresh: () => {
      mutate();
    },
  };
};

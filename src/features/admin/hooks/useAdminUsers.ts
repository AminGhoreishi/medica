"use client";

import { useSearchParams } from "next/navigation";
import useSWR from "swr";
import type {
  AdminUserData,
  AdminUsersFilterRole,
  ApiResponse,
  UseAdminUsersReturn,
} from "@/types";

const fetcher = async (url: string): Promise<ApiResponse<AdminUserData>> => {
  const res = await fetch(url);
  if (!res.ok) {
    throw new Error("خطا در دریافت لیست کاربران");
  }
  return res.json();
};

export const useAdminUsers = (): UseAdminUsersReturn => {
  const searchParams = useSearchParams();
  const rawRole = searchParams.get("role");
  const activeFilter: AdminUsersFilterRole =
    rawRole === "user" || rawRole === "doctor" || rawRole === "admin"
      ? rawRole
      : "all";

  const query = searchParams.toString();
  const endpoint = query ? `/api/admin/users?${query}` : "/api/admin/users";

  const { data: response, error: swrError, isLoading, mutate } = useSWR<
    ApiResponse<AdminUserData>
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

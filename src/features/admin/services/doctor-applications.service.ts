import { headers } from "next/headers";
import type {
  AdminDoctorApplicationsData,
  AdminDoctorApplicationsFilterStatus,
  ApiResponse,
} from "@/types";

const fallbackData: AdminDoctorApplicationsData = {
  items: [],
  counts: {
    all: 0,
    pending: 0,
    approved: 0,
    rejected: 0,
  },
  pagination: {
    page: 1,
    limit: 10,
    totalItems: 0,
    totalPages: 1,
  },
};

export const getAdminDoctorApplications = async (
  filter: AdminDoctorApplicationsFilterStatus = "all",
  page: number = 1,
  limit: number = 10
): Promise<AdminDoctorApplicationsData> => {
  const params = new URLSearchParams({
    status: filter,
    page: page.toString(),
    limit: limit.toString(),
  });

  const apiBase =
    process.env.NEXT_PUBLIC_API_URL ||
    (process.env.NEXTAUTH_URL
      ? `${process.env.NEXTAUTH_URL}/api`
      : "http://localhost:3000/api");

  const url = `${apiBase}/admin/doctor-applications?${params.toString()}`;

  let cookieHeader = "";
  try {
    const headersList = await headers();
    cookieHeader = headersList.get("cookie") ?? "";
  } catch {
    cookieHeader = "";
  }

  try {
    const res = await fetch(url, {
      cache: "no-store",
      headers: {
        ...(cookieHeader ? { cookie: cookieHeader } : {}),
      },
    });

    if (!res.ok) {
      console.error("Failed to fetch doctor applications:", res.status, res.statusText);
      return fallbackData;
    }

    const json: ApiResponse<AdminDoctorApplicationsData> = await res.json();

    if (!json.success || !json.data) {
      return fallbackData;
    }

    return json.data;
  } catch (error) {
    console.error("Error calling doctor applications API endpoint:", error);
    return fallbackData;
  }
};

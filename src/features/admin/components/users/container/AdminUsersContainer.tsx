"use client";

import { LuInbox, LuUsers } from "react-icons/lu";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
} from "@/components/ui";
import { AdminUsersFilterTabs } from "./AdminUsersFilterTabs";
import { AdminUserCard } from "./AdminUserCard";
import { AdminUserCardSkeleton } from "./AdminUserCardSkeleton";
import { AdminUsersPagination } from "./AdminUsersPagination";
import { useAdminUsers } from "../../hooks";
import { cn } from "@/lib/utils";
import type { AdminUsersContainerProps } from "@/types";

export const AdminUsersContainer = ({
  className,
}: AdminUsersContainerProps) => {
  const { data, isLoading, error, activeFilter, refresh } = useAdminUsers();

  const items = data?.items ?? [];
  const counts = data?.counts ?? {
    all: 0,
    user: 0,
    doctor: 0,
    admin: 0,
  };

  return (
    <div className={cn("flex flex-col gap-6", className)} dir="rtl">
      <Card className="border border-slate-100 shadow-xs">
        <CardHeader>
          <div className="flex items-center gap-3">
            <div className="size-10 rounded-xl bg-cyan-50 text-[#0096a6] flex items-center justify-center shrink-0">
              <LuUsers className="size-5" />
            </div>
            <div>
              <CardTitle>مدیریت کاربران و بیماران سامانه</CardTitle>
              <CardDescription>
                مشاهده اعضا، اطلاعات تماس، سوابق و مدیریت سطوح دسترسی کاربران
              </CardDescription>
            </div>
          </div>
        </CardHeader>
      </Card>

      <AdminUsersFilterTabs
        activeFilter={activeFilter}
        counts={counts}
      />

      {isLoading ? (
        <div className="flex flex-col gap-4">
          <AdminUserCardSkeleton />
          <AdminUserCardSkeleton />
          <AdminUserCardSkeleton />
        </div>
      ) : error ? (
        <Card className="border border-rose-100 bg-rose-50/50 p-6 text-center">
          <p className="text-sm font-medium text-rose-600">{error}</p>
        </Card>
      ) : items.length === 0 ? (
        <Card className="border border-slate-100 shadow-xs py-12 text-center">
          <CardContent className="flex flex-col items-center justify-center gap-3">
            <div className="size-12 rounded-2xl bg-slate-50 text-slate-400 flex items-center justify-center">
              <LuInbox className="size-6" />
            </div>
            <p className="text-sm font-semibold text-slate-700">
              هیچ کاربری در این بخش یافت نشد.
            </p>
            <p className="text-xs text-slate-400">
              کاربران ثبت‌نام‌شده در سامانه در این بخش لیست خواهند شد.
            </p>
          </CardContent>
        </Card>
      ) : (
        <div className="flex flex-col gap-4">
          {items.map((user) => (
            <AdminUserCard
              key={user.id}
              user={user}
              onActionSuccess={refresh}
            />
          ))}

          {data?.pagination && (
            <AdminUsersPagination
              pagination={data.pagination}
              activeFilter={activeFilter}
            />
          )}
        </div>
      )}
    </div>
  );
};

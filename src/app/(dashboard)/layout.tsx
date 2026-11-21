import { Suspense } from "react";
import {
  UserDashboardHeader,
  UserDashboardSidebarContainer,
  UserDashboardSidebarSkeleton,
} from "@/features/dashboard";
import type { WithChildrenProps } from "@/types";

export default function DashboardLayout({ children }: WithChildrenProps) {
  return (
    <div className="min-h-screen flex flex-col bg-slate-50/70" dir="rtl">
      <UserDashboardHeader />
      <main className="flex-1 py-8 px-4 sm:px-6 lg:px-8">
        <div className="container mx-auto max-w-7xl font-dana">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
            <div className="hidden md:block md:col-span-5 lg:col-span-4 xl:col-span-3 md:sticky md:top-20">
              <Suspense fallback={<UserDashboardSidebarSkeleton />}>
                <UserDashboardSidebarContainer />
              </Suspense>
            </div>

            <div className="col-span-1 md:col-span-7 lg:col-span-8 xl:col-span-9 flex flex-col gap-6">
              {children}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

import { Suspense } from "react";
import Link from "next/link";
import { LuHeartPulse, LuSearch, LuGlobe } from "react-icons/lu";
import { auth } from "@/auth";
import { AuthButton, AuthButtonSkeleton } from "@/components";
import { UserDashboardMobileNav } from "./UserDashboardMobileNav";
import { cn } from "@/lib/utils";
import type { UserDashboardHeaderProps } from "@/types";

const UserDashboardHeaderAuth = async () => {
  const session = await auth();
  return <AuthButton user={session?.user ?? null} />;
};

export const UserDashboardHeader = ({
  className,
}: UserDashboardHeaderProps) => {
  return (
    <header
      className={cn(
        "sticky top-0 z-40 w-full bg-white/95 backdrop-blur-md border-b border-slate-100 shadow-xs font-dana",
        className
      )}
      dir="rtl"
    >
      <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <UserDashboardMobileNav />

          <Link href="/dashboard" className="flex items-center gap-2.5 group">
            <div className="size-9 rounded-xl bg-cyan-50 text-[#0096a6] flex items-center justify-center font-bold shadow-xs group-hover:scale-105 transition-transform">
              <LuHeartPulse className="size-5" />
            </div>
            <div className="flex flex-col">
              <span className="text-base font-bold text-slate-800 leading-tight">پزشک‌یاب</span>
              <span className="text-[10px] font-semibold text-[#0096a6]">پیشخوان کاربری</span>
            </div>
          </Link>
        </div>

        <div className="flex items-center gap-2.5 sm:gap-3">
          <Link
            href="/doctors"
            className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold text-slate-700 hover:text-[#0096a6] hover:bg-cyan-50/60 border border-slate-200 transition-colors"
          >
            <LuSearch className="size-3.5 text-slate-400" />
            <span>رزرو نوبت جدید</span>
          </Link>

          <Link
            href="/"
            className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold text-slate-600 hover:text-slate-900 hover:bg-slate-50 border border-slate-200 transition-colors"
          >
            <LuGlobe className="size-3.5 text-slate-400" />
            <span>صفحه اصلی</span>
          </Link>

          <Suspense fallback={<AuthButtonSkeleton />}>
            <UserDashboardHeaderAuth />
          </Suspense>
        </div>
      </div>
    </header>
  );
};

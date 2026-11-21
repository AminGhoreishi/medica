import { Suspense } from "react";
import Link from "next/link";
import { LuShieldCheck, LuGlobe, LuLayoutDashboard } from "react-icons/lu";
import { auth } from "@/auth";
import { AuthButton, AuthButtonSkeleton } from "@/components";
import { AdminMobileNav } from "./AdminMobileNav";
import { cn } from "@/lib/utils";
import type { AdminHeaderProps } from "@/types";

const AdminHeaderAuth = async () => {
  const session = await auth();
  return (
    <AuthButton
      user={session?.user ?? null}
      className="bg-slate-900 hover:bg-slate-800"
    />
  );
};

export const AdminHeader = ({ className }: AdminHeaderProps) => {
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
          <AdminMobileNav />

          <Link href="/admin" className="flex items-center gap-2.5 group">
            <div className="size-9 rounded-xl bg-linear-to-tr from-slate-900 to-indigo-900 text-white flex items-center justify-center font-bold shadow-xs group-hover:scale-105 transition-transform">
              <LuShieldCheck className="size-5" />
            </div>
            <div className="flex flex-col">
              <span className="text-base font-bold text-slate-800 leading-tight">پزشک‌یاب</span>
              <span className="text-[10px] font-semibold text-indigo-600">پنل مدیریت سامانه</span>
            </div>
          </Link>
        </div>

        <div className="flex items-center gap-2.5 sm:gap-3">
          <Link
            href="/"
            target="_blank"
            className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold text-slate-600 hover:text-slate-900 hover:bg-slate-50 border border-slate-200 transition-colors"
          >
            <LuGlobe className="size-3.5 text-slate-400" />
            <span>مشاهده وب‌سایت</span>
          </Link>

          <Link
            href="/dashboard"
            className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold text-indigo-700 bg-indigo-50 hover:bg-indigo-100 border border-indigo-100 transition-colors"
          >
            <LuLayoutDashboard className="size-3.5" />
            <span>داشبورد کاربری</span>
          </Link>

          <Suspense fallback={<AuthButtonSkeleton />}>
            <AdminHeaderAuth />
          </Suspense>
        </div>
      </div>
    </header>
  );
};

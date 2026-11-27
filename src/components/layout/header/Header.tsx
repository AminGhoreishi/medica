import { Suspense } from "react";
import { connection } from "next/server";
import Link from "next/link";
import { LuHeartPulse } from "react-icons/lu";
import { auth } from "@/auth";
import { AuthButton } from "./AuthButton";
import { AuthButtonSkeleton } from "./AuthButtonSkeleton";
import { DesktopNav } from "./DesktopNav";
import { MobileNav } from "./MobileNav";
import type { NavigationItem, MobileNavProps } from "@/types";

const NAVIGATION_ITEMS: readonly NavigationItem[] = [
  { label: "خانه", href: "/" },
  { label: "تخصص‌ها", href: "/specialties" },
  { label: "پزشکان", href: "/doctors" },
  { label: "مراکز درمانی", href: "/medical-centers" },
  { label: "وبلاگ", href: "/blog" },
  { label: "درباره ما", href: "/about" },
  { label: "تماس با ما", href: "/contact" },
];

const HeaderAuth = async () => {
  await connection();
  const session = await auth();
  const user = session?.user ?? null;
  return <AuthButton user={user} />;
};

const HeaderMobileNav = async ({ items }: MobileNavProps) => {
  await connection();
  const session = await auth();
  const user = session?.user ?? null;
  return <MobileNav items={items} user={user} />;
};

export const Header = () => {
  return (
    <header
      className="sticky top-0 z-50 w-full bg-white/95 backdrop-blur-md border-b border-slate-100 shadow-xs font-dana"
      dir="rtl"
    >
      <div className="container mx-auto flex items-center justify-between h-20">
        <Link href="/" className="flex items-center gap-3 group">
          <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-cyan-50/80 text-[#0096a6] group-hover:scale-105 transition-transform duration-200">
            <LuHeartPulse className="w-6 h-6" />
          </div>
          <span className="text-2xl font-bold tracking-tight text-[#163a50] font-morabba">
            پزشک‌یاب
          </span>
        </Link>

        <DesktopNav items={NAVIGATION_ITEMS} />

        <div className="hidden lg:flex items-center">
          <Suspense fallback={<AuthButtonSkeleton />}>
            <HeaderAuth />
          </Suspense>
        </div>

        <Suspense fallback={<MobileNav items={NAVIGATION_ITEMS} />}>
          <HeaderMobileNav items={NAVIGATION_ITEMS} />
        </Suspense>
      </div>
    </header>
  );
};

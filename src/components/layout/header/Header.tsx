import { Suspense } from "react";
import Link from "next/link";
import { LuHeartPulse } from "react-icons/lu";
import { auth } from "@/auth";
import { AuthButton } from "./AuthButton";
import { AuthButtonSkeleton } from "./AuthButtonSkeleton";
import { MobileNav } from "./MobileNav";
import type { NavigationItem, MobileNavProps } from "@/types";

const NAVIGATION_ITEMS: readonly NavigationItem[] = [
  { label: "خانه", href: "/", isActive: true },
  { label: "تخصص‌ها", href: "/specialties" },
  { label: "پزشکان", href: "/doctors" },
  { label: "مراکز درمانی", href: "/medical-centers" },
  { label: "وبلاگ", href: "/blog" },
  { label: "درباره ما", href: "/about" },
  { label: "تماس با ما", href: "/contact" },
];

const HeaderAuth = async () => {
  const session = await auth();
  const user = session?.user ?? null;
  return <AuthButton user={user} />;
};

const HeaderMobileNav = async ({ items }: MobileNavProps) => {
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
          <span className="text-2xl font-bold tracking-tight text-[#163a50]">پزشک‌یاب</span>
        </Link>

        <nav className="hidden lg:flex items-center gap-8 h-full">
          {NAVIGATION_ITEMS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`relative flex items-center h-full text-[15px]  font-medium transition-colors duration-200 ${
                item.isActive
                  ? "text-[#0096a6] font-semibold after:absolute after:bottom-0 after:right-0 after:left-0 after:h-[3px] after:bg-[#0096a6] after:rounded-full"
                  : "text-slate-600 hover:text-[#0096a6]"
              }`}
            >
              {item.label}
            </Link>
          ))}
        </nav>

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

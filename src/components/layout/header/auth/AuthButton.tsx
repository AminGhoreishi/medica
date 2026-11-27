"use client";

import { useRouter } from "next/navigation";
import { LuLogIn } from "react-icons/lu";
import { AuthUserMenu } from "./AuthUserMenu";
import type { AuthButtonProps } from "@/types";

export const AuthButton = ({ className, onClick, user }: AuthButtonProps) => {
  const router = useRouter();

  const handleAuthNavigation = () => {
    if (onClick) {
      onClick();
      return;
    }
    router.push("/login");
  };

  if (user) {
    return <AuthUserMenu user={user} className={className} onClick={onClick} />;
  }

  return (
    <button
      type="button"
      onClick={handleAuthNavigation}
      className={`inline-flex items-center gap-2 px-4 py-2 text-sm font-medium text-[#0096a6] border border-[#0096a6] rounded-xl hover:bg-[#0096a6]/5 active:scale-98 transition-all duration-200 cursor-pointer ${
        className ?? ""
      }`}
    >
      <span>ورود / ثبت‌نام</span>
      <LuLogIn className="w-4 h-4 shrink-0" />
    </button>
  );
};

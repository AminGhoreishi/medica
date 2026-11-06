"use client";

import { signIn } from "next-auth/react";
import { FcGoogle } from "react-icons/fc";
import type { GoogleAuthButtonProps } from "@/types";

export const GoogleAuthButton = ({
  label = "ورود با گوگل",
  className,
}: GoogleAuthButtonProps) => {
  const isGoogleAuthEnabled =
    process.env.NEXT_PUBLIC_ENABLE_GOOGLE_AUTH === "true";

  if (isGoogleAuthEnabled) {
    return (
      <button
        type="button"
        onClick={() => signIn("google")}
        className={`w-full py-2.5 px-4 bg-white border border-slate-200 hover:bg-slate-50 active:bg-slate-100 rounded-xl text-slate-700 text-xs sm:text-sm font-medium flex items-center justify-center gap-2 transition-colors duration-150 cursor-pointer shadow-2xs ${
          className ?? ""
        }`}
      >
        <FcGoogle className="w-4 h-4 shrink-0" />
        <span>{label}</span>
      </button>
    );
  }

  return (
    <button
      type="button"
      disabled
      aria-disabled="true"
      title={`${label} به‌زودی فعال خواهد شد`}
      className={`w-full py-2.5 px-4 bg-slate-50 border border-slate-200 rounded-xl text-slate-400 text-xs sm:text-sm font-medium flex items-center justify-center gap-2 cursor-not-allowed shadow-2xs opacity-75 ${
        className ?? ""
      }`}
    >
      <FcGoogle className="w-4 h-4 shrink-0 grayscale opacity-50" />
      <span>{label} (به‌زودی)</span>
    </button>
  );
};


"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { signIn } from "next-auth/react";
import { LuLogIn } from "react-icons/lu";
import { LoginFormFields } from "./LoginFormFields";
import { GoogleAuthButton } from "./GoogleAuthButton";
import { loginSchema } from "../schemas/auth.schema";
import type { LoginFormData, LoginFormProps } from "@/types";

export const LoginForm = ({ className }: LoginFormProps) => {
  const router = useRouter();
  const [showPassword, setShowPassword] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
    defaultValues: { identifier: "", password: "" },
  });

  const handleFormSubmit = async (data: LoginFormData) => {
    setServerError(null);

    const result = await signIn("credentials", {
      email: data.identifier,
      password: data.password,
      redirect: false,
    });

    if (!result?.ok) {
      setServerError("شماره موبایل، ایمیل یا رمز عبور اشتباه است.");
      return;
    }

    router.push("/");
    router.refresh();
  };

  return (
    <div
      className={`w-full max-w-md mx-auto bg-white rounded-3xl border border-slate-100 p-6 sm:p-8 shadow-[0_4px_24px_rgba(0,0,0,0.06)] flex flex-col gap-5 ${
        className ?? ""
      }`}
      dir="rtl"
    >
      <div className="flex flex-col items-center text-center">
        <div className="flex items-center justify-center w-13 h-13 rounded-full bg-blue-50 text-blue-600 mb-3.5 shadow-2xs">
          <LuLogIn className="w-6 h-6" />
        </div>
        <h1 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight mb-1 font-morabba">
          ورود به پزشک‌یاب
        </h1>
        <p className="text-xs text-slate-500">
          برای دسترسی به حساب کاربری و نوبت‌ها، وارد شوید
        </p>
      </div>

      {serverError && (
        <div className="rounded-xl border border-red-200 bg-red-50 p-2.5 text-xs text-red-600 text-center font-medium">
          {serverError}
        </div>
      )}

      <form
        onSubmit={handleSubmit(handleFormSubmit)}
        className="flex flex-col gap-4"
        noValidate
      >
        <LoginFormFields
          register={register}
          errors={errors}
          showPassword={showPassword}
          onTogglePassword={() => setShowPassword((prev) => !prev)}
        />

        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full py-2.5 px-4 bg-blue-600 hover:bg-blue-700 active:bg-blue-800 disabled:opacity-50 text-white rounded-xl font-semibold text-xs sm:text-sm shadow-xs transition-colors duration-150 cursor-pointer"
        >
          {isSubmitting ? "در حال ورود..." : "ورود"}
        </button>
      </form>

      <div className="relative flex items-center justify-center">
        <div className="w-full border-t border-slate-200" />
        <span className="absolute bg-white px-3 text-[11px] text-slate-400 font-medium">
          یا
        </span>
      </div>

      <GoogleAuthButton label="ورود با گوگل" />

      <div className="text-center text-xs text-slate-600">
        <span>حساب کاربری ندارید؟ </span>
        <Link
          href="/reg"
          className="text-blue-600 hover:text-blue-700 font-semibold"
        >
          ثبت‌نام کنید
        </Link>
      </div>
    </div>
  );
};

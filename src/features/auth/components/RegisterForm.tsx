"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { signIn } from "next-auth/react";
import { LuUserPlus } from "react-icons/lu";
import { FcGoogle } from "react-icons/fc";
import { RegisterRoleToggle } from "./RegisterRoleToggle";
import { RegisterFormFields } from "./RegisterFormFields";
import { registerAction } from "../actions/auth.actions";
import { registerSchema } from "../schemas/auth.schema";
import type { RegisterFormData, RegisterFormProps, RegisterRole } from "@/types";

export const RegisterForm = ({ className }: RegisterFormProps) => {
  const router = useRouter();
  const [selectedRole, setSelectedRole] = useState<RegisterRole>("doctor");
  const [showPassword, setShowPassword] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);

  const isGoogleAuthEnabled =
    process.env.NEXT_PUBLIC_ENABLE_GOOGLE_AUTH === "true";

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm<RegisterFormData>({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      role: "doctor",
      firstName: "",
      lastName: "",
      phone: "",
      email: "",
      password: "",
      acceptTerms: false,
    },
  });

  const handleRoleChange = (role: RegisterRole) => {
    setSelectedRole(role);
    setValue("role", role, { shouldValidate: true });
  };

  const handleFormSubmit = async (data: RegisterFormData) => {
    setServerError(null);
    const result = await registerAction(data);
    if (!result.success) {
      setServerError(result.message || "خطایی در ثبت‌نام رخ داد.");
      return;
    }
    const redirectPath =
      result.data?.role === "doctor" ? "/doctor-dashboard" : "/dashboard";
    const signInResult = await signIn("credentials", {
      email: data.phone,
      password: data.password,
      redirect: false,
    });
    if (signInResult?.ok) {
      router.push(redirectPath);
      return;
    }
    router.push("/login");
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
          <LuUserPlus className="w-6 h-6" />
        </div>
        <h1 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight mb-1">
          ثبت نام در مدیکتو
        </h1>
        <p className="text-xs text-slate-500">
          برای دسترسی به امکانات کامل سایت، ثبت نام کنید
        </p>
      </div>

      <RegisterRoleToggle selectedRole={selectedRole} onRoleChange={handleRoleChange} />

      {serverError && (
        <div className="rounded-xl border border-red-200 bg-red-50 p-2.5 text-xs text-red-600 text-center font-medium">
          {serverError}
        </div>
      )}

      <form onSubmit={handleSubmit(handleFormSubmit)} className="flex flex-col gap-4" noValidate>
        <RegisterFormFields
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
          {isSubmitting ? "در حال ثبت نام..." : "ثبت نام"}
        </button>
      </form>

      <div className="relative flex items-center justify-center">
        <div className="w-full border-t border-slate-200" />
        <span className="absolute bg-white px-3 text-[11px] text-slate-400 font-medium">یا</span>
      </div>

      {isGoogleAuthEnabled ? (
        <button
          type="button"
          onClick={() => signIn("google")}
          className="w-full py-2.5 px-4 bg-white border border-slate-200 hover:bg-slate-50 active:bg-slate-100 rounded-xl text-slate-700 text-xs sm:text-sm font-medium flex items-center justify-center gap-2 transition-colors duration-150 cursor-pointer shadow-2xs"
        >
          <FcGoogle className="w-4 h-4 shrink-0" />
          <span>ثبت نام با گوگل</span>
        </button>
      ) : (
        <button
          type="button"
          disabled
          aria-disabled="true"
          title="ورود با گوگل به‌زودی فعال خواهد شد"
          className="w-full py-2.5 px-4 bg-slate-50 border border-slate-200 rounded-xl text-slate-400 text-xs sm:text-sm font-medium flex items-center justify-center gap-2 cursor-not-allowed shadow-2xs opacity-75"
        >
          <FcGoogle className="w-4 h-4 shrink-0 grayscale opacity-50" />
          <span>ثبت نام با گوگل (به‌زودی)</span>
        </button>
      )}

      <div className="text-center text-xs text-slate-600">
        <span>قبلاً ثبت نام کرده‌اید؟ </span>
        <Link href="/login" className="text-blue-600 hover:text-blue-700 font-semibold">
          وارد شوید
        </Link>
      </div>
    </div>
  );
};

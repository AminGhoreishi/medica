"use server";

import bcrypt from "bcryptjs";
import { connectToDatabase } from "@/lib/db";
import { User } from "@/models/User";
import type {
  ApiResponse,
  AuthResponse,
  LoginCredentials,
  RegisterFormData,
  RegisterActionResult,
  UserRole,
} from "@/types";

export const loginAction = async (
  credentials: LoginCredentials
): Promise<ApiResponse<AuthResponse | null>> => {
  void credentials;
  return {
    data: null,
    success: true,
  };
};

export const registerAction = async (
  formData: RegisterFormData
): Promise<ApiResponse<RegisterActionResult | null>> => {
  if (!formData.firstName || !formData.lastName || !formData.phone || !formData.password) {
    return {
      success: false,
      message: "لطفاً تمام فیلدهای الزامی را تکمیل کنید.",
      data: null,
    };
  }

  if (!formData.acceptTerms) {
    return {
      success: false,
      message: "پذیرش قوانین و مقررات برای ثبت‌نام الزامی است.",
      data: null,
    };
  }

  const phone = formData.phone.trim();
  const email = formData.email?.trim().toLowerCase() || undefined;

  try {
    await connectToDatabase();

    const existingUser = await User.findOne({ phone });
    if (existingUser) {
      return {
        success: false,
        message: "کاربری با این شماره موبایل قبلاً ثبت‌نام کرده است.",
        data: null,
      };
    }

    if (email) {
      const existingEmail = await User.findOne({ email });
      if (existingEmail) {
        return {
          success: false,
          message: "کاربری با این ایمیل قبلاً ثبت‌نام کرده است.",
          data: null,
        };
      }
    }

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(formData.password, salt);
    const role: UserRole = formData.role === "doctor" ? "doctor" : "user";

    const newUser = await User.create({
      name: formData.firstName.trim(),
      lastName: formData.lastName.trim(),
      phone,
      email,
      password: hashedPassword,
      role,
    });

    return {
      success: true,
      message: "ثبت‌نام با موفقیت انجام شد.",
      data: {
        userId: newUser._id.toString(),
        phone: newUser.phone,
        role: newUser.role,
      },
    };
  } catch (error) {
    return {
      success: false,
      message: error instanceof Error ? error.message : "خطایی در ثبت‌نام رخ داد.",
      data: null,
    };
  }
};

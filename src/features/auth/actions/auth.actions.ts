"use server";

import bcrypt from "bcryptjs";
import { connectToDatabase, checkRateLimit, getClientIp } from "@/lib";
import { User } from "@/models/User";
import { registerSchema } from "../schemas/auth.schema";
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
  const clientIp = await getClientIp();
  const rateLimitResult = checkRateLimit(`register:${clientIp}`, {
    limit: 5,
    windowMs: 10 * 60 * 1000,
  });

  if (!rateLimitResult.isAllowed) {
    return {
      success: false,
      message: `تعداد تلاش‌های شما بیش از حد مجاز است. لطفاً ${rateLimitResult.retryAfterSeconds} ثانیه دیگر دوباره امتحان کنید.`,
      data: null,
    };
  }

  const validationResult = registerSchema.safeParse(formData);
  if (!validationResult.success) {
    const firstIssueMessage =
      validationResult.error.issues[0]?.message || "اطلاعات ارسالی نامعتبر است.";
    return {
      success: false,
      message: firstIssueMessage,
      data: null,
    };
  }

  const validatedData = validationResult.data;
  const email = validatedData.email?.trim().toLowerCase() || undefined;

  try {
    await connectToDatabase();

    const duplicateCheckConditions = email
      ? [{ phone: validatedData.phone }, { email }]
      : [{ phone: validatedData.phone }];

    const existingAccount = await User.findOne({
      $or: duplicateCheckConditions,
    });

    if (existingAccount) {
      return {
        success: false,
        message:
          "حساب کاربری با این اطلاعات از قبل وجود دارد. لطفاً وارد حساب خود شوید.",
        data: null,
      };
    }

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(validatedData.password, salt);
    const assignedRole: UserRole = "user";

    const newUser = await User.create({
      name: validatedData.firstName.trim(),
      lastName: validatedData.lastName.trim(),
      phone: validatedData.phone,
      email,
      password: hashedPassword,
      role: assignedRole,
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
    console.error("Registration error:", error);

    const isDuplicateKeyError =
      typeof error === "object" &&
      error !== null &&
      "code" in error &&
      error.code === 11000;

    if (isDuplicateKeyError) {
      return {
        success: false,
        message:
          "حساب کاربری با این اطلاعات از قبل وجود دارد. لطفاً وارد حساب خود شوید.",
        data: null,
      };
    }

    return {
      success: false,
      message: "خطایی در فرآیند ثبت‌نام رخ داده است. لطفاً مجدداً تلاش کنید.",
      data: null,
    };
  }
};

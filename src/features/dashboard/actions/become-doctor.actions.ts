"use server";

import { revalidatePath } from "next/cache";
import { auth } from "@/auth";
import { connectToDatabase, checkRateLimit } from "@/lib";
import { User } from "@/models/User";
import { Doctor } from "@/models/Doctor";
import { DoctorApplication } from "@/models/DoctorApplication";
import { toEnglishDigits } from "@/utils";
import { becomeDoctorSchema } from "../schemas/become-doctor.schema";
import type { ApiResponse, BecomeDoctorInput, BecomeDoctorResult, IDoctor } from "@/types";

const SPECIALTY_NAMES: Record<string, string> = {
  psychology: "روانشناسی",
  neurology: "مغز و اعصاب",
  internal: "داخلی",
  pediatrics: "کودکان",
  dermatology: "پوست و مو",
  cardiology: "قلب و عروق",
  orthopedics: "ارتوپدی",
  gastroenterology: "گوارش و کبد",
  pulmonology: "ریه و دستگاه تنفسی",
  more: "سایر تخصص‌ها",
};

export const becomeDoctorAction = async (
  input: BecomeDoctorInput
): Promise<ApiResponse<BecomeDoctorResult | null>> => {
  const session = await auth();

  if (!session?.user?.id) {
    return {
      success: false,
      data: null,
      message: "لطفاً ابتدا وارد حساب کاربری خود شوید.",
    };
  }

  const rateLimitResult = checkRateLimit(`become-doctor:${session.user.id}`, {
    limit: 5,
    windowMs: 60 * 1000,
  });

  if (!rateLimitResult.isAllowed) {
    return {
      success: false,
      data: null,
      message: `تعداد درخواست‌های شما بیش از حد مجاز است. لطفاً ${rateLimitResult.retryAfterSeconds} ثانیه دیگر دوباره امتحان کنید.`,
    };
  }

  const validation = becomeDoctorSchema.safeParse(input);

  if (!validation.success) {
    const firstErrorMessage =
      validation.error.issues[0]?.message ?? "اطلاعات ارسالی نامعتبر است.";
    return {
      success: false,
      data: null,
      message: firstErrorMessage,
    };
  }

  const validated = validation.data;

  try {
    await connectToDatabase();

    const user = await User.findById(session.user.id);

    if (!user) {
      return {
        success: false,
        data: null,
        message: "حساب کاربری یافت نشد.",
      };
    }

    const existingDoctorByUser = await Doctor.findOne({ userId: user._id }).lean<IDoctor>();

    if (existingDoctorByUser || user.role === "doctor") {
      return {
        success: true,
        data: {
          doctorSlug: existingDoctorByUser?.slug,
          status: "approved",
        },
        message: "حساب شما از قبل به عنوان پزشک ثبت و تایید شده است.",
      };
    }

    const existingPendingApplication = await DoctorApplication.findOne({
      userId: user._id,
      status: "pending",
    });

    if (existingPendingApplication) {
      return {
        success: false,
        data: null,
        message: "شما در حال حاضر یک درخواست عضویت در حال بررسی دارید.",
      };
    }

    const duplicateCouncilCode = await Doctor.findOne({
      medicalCouncilCode: validated.medicalCouncilCode,
    });

    if (duplicateCouncilCode) {
      return {
        success: false,
        data: null,
        message: "این کد نظام پزشکی قبلاً توسط پزشک دیگری در سامانه ثبت شده است.",
      };
    }

    const duplicatePendingApplication = await DoctorApplication.findOne({
      medicalCouncilCode: validated.medicalCouncilCode,
      userId: { $ne: user._id },
      status: "pending",
    });

    if (duplicatePendingApplication) {
      return {
        success: false,
        data: null,
        message: "درخواستی با این کد نظام پزشکی توسط کاربر دیگری در سامانه ثبت شده و در حال بررسی است.",
      };
    }

    const specialty = SPECIALTY_NAMES[validated.specialtySlug] ?? "پزشک متخصص";
    const fullName = `${user.name} ${user.lastName || ""}`.trim();
    const formattedDoctorName = fullName.startsWith("دکتر") ? fullName : `دکتر ${fullName}`;
    const numericVisitFee = Number(toEnglishDigits(validated.visitFee).replace(/\D/g, "")) || 0;

    const newApplication = new DoctorApplication({
      userId: user._id,
      fullName: formattedDoctorName,
      medicalCouncilCode: validated.medicalCouncilCode,
      specialty,
      specialtySlug: validated.specialtySlug,
      phone: validated.phone,
      address: validated.address,
      visitFee: numericVisitFee,
      bioSummary: validated.bioSummary || `متخصص ${specialty}، نظام پزشکی: ${validated.medicalCouncilCode}`,
      status: "pending",
    });

    await newApplication.save();

    revalidatePath("/dashboard");
    revalidatePath("/dashboard/become-doctor");

    return {
      success: true,
      data: {
        applicationId: newApplication._id.toString(),
        status: "pending",
      },
      message: "درخواست عضویت شما با موفقیت ثبت شد و پس از بررسی مدارک توسط کارشناسان تایید خواهد شد.",
    };
  } catch (error) {
    console.error("Become doctor action error:", error);
    return {
      success: false,
      data: null,
      message: "خطایی در ثبت اطلاعات درخواست رخ داد. لطفاً دوباره تلاش کنید.",
    };
  }
};

export const cancelDoctorApplicationAction = async (
  applicationId: string
): Promise<ApiResponse<null>> => {
  const session = await auth();

  if (!session?.user?.id) {
    return {
      success: false,
      data: null,
      message: "لطفاً ابتدا وارد حساب کاربری خود شوید.",
    };
  }

  try {
    await connectToDatabase();

    const deleted = await DoctorApplication.findOneAndDelete({
      _id: applicationId,
      userId: session.user.id,
      status: "pending",
    });

    if (!deleted) {
      return {
        success: false,
        data: null,
        message: "درخواست مورد نظر یافت نشد یا امکان لغو آن وجود ندارد.",
      };
    }

    revalidatePath("/dashboard");
    revalidatePath("/dashboard/become-doctor");

    return {
      success: true,
      data: null,
      message: "درخواست عضویت شما با موفقیت لغو شد.",
    };
  } catch (error) {
    console.error("Cancel doctor application error:", error);
    return {
      success: false,
      data: null,
      message: "خطایی در لغو درخواست رخ داد. لطفاً مجدداً تلاش کنید.",
    };
  }
};

"use server";

import { revalidatePath } from "next/cache";
import { auth } from "@/auth";
import { connectToDatabase, checkRateLimit } from "@/lib";
import { User } from "@/models/User";
import { Doctor } from "@/models/Doctor";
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

    if (existingDoctorByUser) {
      user.role = "doctor";
      await user.save();

      revalidatePath("/dashboard");
      revalidatePath("/doctor-dashboard");

      return {
        success: true,
        data: { doctorSlug: existingDoctorByUser.slug },
        message: "حساب شما از قبل به عنوان پزشک ثبت شده است.",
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

    const specialty = SPECIALTY_NAMES[validated.specialtySlug] ?? "پزشک متخصص";
    const doctorSlug = `dr-${validated.medicalCouncilCode}-${user._id.toString().slice(-4)}`;

    const fullName = `${user.name} ${user.lastName || ""}`.trim();
    const formattedDoctorName = fullName.startsWith("دکتر") ? fullName : `دکتر ${fullName}`;

    const newDoctor = new Doctor({
      userId: user._id,
      name: formattedDoctorName,
      specialty,
      specialtySlug: validated.specialtySlug,
      rating: "۵.۰",
      ratingValue: 5.0,
      reviewCount: "۰",
      reviewCountValue: 0,
      location: validated.address,
      address: validated.address,
      phone: validated.phone,
      visitFee: validated.visitFee,
      imageUrl: session.user.image || "/images/doctor-mahdavi.png",
      slug: doctorSlug,
      medicalCouncilCode: validated.medicalCouncilCode,
      bioSummary: validated.bioSummary || `متخصص ${specialty}، نظام پزشکی: ${validated.medicalCouncilCode}`,
      bioFull: validated.bioSummary || undefined,
      isVerified: true,
      galleryImages: [],
    });

    await newDoctor.save();

    user.role = "doctor";
    await user.save();

    revalidatePath("/dashboard");
    revalidatePath("/doctor-dashboard");
    revalidatePath("/doctors");

    return {
      success: true,
      data: { doctorSlug: newDoctor.slug },
      message: "تبریک! حساب کاربری شما با موفقیت به پزشک ارتقا یافت.",
    };
  } catch (error) {
    console.error("Become doctor action error:", error);
    return {
      success: false,
      data: null,
      message: "خطایی در ثبت اطلاعات پزشک رخ داد. لطفاً دوباره تلاش کنید.",
    };
  }
};

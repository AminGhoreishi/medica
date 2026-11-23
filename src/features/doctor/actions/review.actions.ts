"use server";

import { revalidatePath } from "next/cache";
import { auth } from "@/auth";
import { connectToDatabase } from "@/lib/db";
import { Doctor } from "@/models/Doctor";
import { Review } from "@/models/Review";
import { toPersianDigits } from "@/utils";
import { createReviewSchema } from "../schemas/review.schema";
import { checkDoctorReviewEligibility } from "../services/doctor-reviews.service";
import type { ApiResponse, CreateReviewInput } from "@/types";

export const createDoctorReviewAction = async (
  input: CreateReviewInput
): Promise<ApiResponse<null>> => {
  const session = await auth();

  if (!session?.user?.id) {
    return {
      success: false,
      data: null,
      message: "برای ثبت نظر، ابتدا باید وارد حساب کاربری خود شوید",
    };
  }

  const validationResult = createReviewSchema.safeParse(input);

  if (!validationResult.success) {
    const firstErrorMessage =
      validationResult.error.issues[0]?.message ?? "اطلاعات ارسالی نامعتبر است";
    return {
      success: false,
      data: null,
      message: firstErrorMessage,
    };
  }

  const { data: validated } = validationResult;

  try {
    await connectToDatabase();

    const doctor = await Doctor.findById(validated.doctorId).lean();

    if (!doctor) {
      return {
        success: false,
        data: null,
        message: "پزشک مورد نظر یافت نشد",
      };
    }

    const eligibility = await checkDoctorReviewEligibility(
      doctor._id,
      session.user.id
    );

    if (!eligibility.canReview) {
      return {
        success: false,
        data: null,
        message: eligibility.message ?? "شما مجاز به ثبت نظر برای این پزشک نیستید",
      };
    }

    await Review.create({
      doctorId: doctor._id,
      userId: session.user.id,
      appointmentId: eligibility.appointmentId,
      patientName: session.user.name || "بیمار",
      rating: validated.rating,
      comment: validated.comment,
      status: "approved",
    });

    const allApprovedReviews = await Review.find({
      doctorId: doctor._id,
      status: "approved",
    }).lean();

    const count = allApprovedReviews.length;
    const avg =
      count > 0
        ? Number(
            (
              allApprovedReviews.reduce((sum, r) => sum + r.rating, 0) / count
            ).toFixed(1)
          )
        : 5.0;

    await Doctor.findByIdAndUpdate(doctor._id, {
      ratingValue: avg,
      rating: toPersianDigits(avg.toFixed(1)),
      reviewCountValue: count,
      reviewCount: toPersianDigits(count.toString()),
    });

    revalidatePath(`/doctor/${validated.doctorSlug}`);

    return {
      success: true,
      data: null,
      message: "نظر و امتیاز شما با موفقیت ثبت شد",
    };
  } catch {
    return {
      success: false,
      data: null,
      message: "خطایی در ثبت نظر رخ داد. لطفاً مجدداً تلاش کنید.",
    };
  }
};

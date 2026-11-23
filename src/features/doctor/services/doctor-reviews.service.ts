import { toJalaali } from "jalaali-js";
import { Review } from "@/models/Review";
import { Appointment } from "@/models/Appointment";
import { PERSIAN_MONTH_NAMES, toPersianDigits } from "@/utils";
import type { Types } from "mongoose";
import type {
  DoctorReviewItem,
  ReviewEligibilityResult,
  IReview,
} from "@/types";

const formatReviewDate = (date?: Date): string => {
  if (!date) {
    return "";
  }
  const { jy, jm, jd } = toJalaali(new Date(date));
  const monthName = PERSIAN_MONTH_NAMES[jm - 1] ?? "";
  return `${toPersianDigits(jd)} ${monthName} ${toPersianDigits(jy)}`;
};

export const getDoctorReviews = async (
  doctorId: Types.ObjectId | string
): Promise<DoctorReviewItem[]> => {
  const reviews = await Review.find({
    doctorId,
    status: "approved",
  })
    .sort({ createdAt: -1 })
    .lean<(IReview & { _id: Types.ObjectId })[]>();

  return reviews.map((r) => ({
    id: r._id.toString(),
    patientName: r.patientName,
    rating: r.rating,
    comment: r.comment,
    date: formatReviewDate(r.createdAt),
  }));
};

export const checkDoctorReviewEligibility = async (
  doctorId: Types.ObjectId | string,
  userId?: string
): Promise<ReviewEligibilityResult> => {
  if (!userId) {
    return {
      canReview: false,
      message: "برای ثبت نظر و امتیاز، لطفاً ابتدا وارد حساب کاربری خود شوید.",
    };
  }

  const completedAppointment = await Appointment.findOne({
    doctorId,
    userId,
    status: { $in: ["completed", "confirmed"] },
  }).lean();

  if (!completedAppointment) {
    return {
      canReview: false,
      message: "تنها بیمارانی که نوبت تایید یا تکمیل‌شده نزد این پزشک دارند مجاز به ثبت نظر هستند.",
    };
  }

  const existingReview = await Review.findOne({
    doctorId,
    userId,
  }).lean();

  if (existingReview) {
    return {
      canReview: false,
      message: "شما قبلاً نظر خود را برای این پزشک ثبت کرده‌اید.",
    };
  }

  return {
    canReview: true,
    appointmentId: completedAppointment._id.toString(),
  };
};

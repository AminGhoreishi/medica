import type { Types } from "mongoose";
import type { DoctorRatingInfo } from "./doctor.types";

export type ReviewStatus = "approved" | "pending" | "rejected";

export interface IReview {
  _id?: Types.ObjectId | string;
  doctorId: Types.ObjectId | string;
  userId: Types.ObjectId | string;
  appointmentId?: Types.ObjectId | string;
  patientName: string;
  rating: number;
  comment: string;
  status: ReviewStatus;
  createdAt?: Date;
  updatedAt?: Date;
}

export interface DoctorReviewItem {
  id: string;
  patientName: string;
  rating: number;
  comment: string;
  date: string;
}

export interface CreateReviewInput {
  doctorId: string;
  doctorSlug: string;
  rating: number;
  comment: string;
}

export interface ReviewEligibilityResult {
  canReview: boolean;
  message?: string;
  appointmentId?: string;
}

export interface DoctorReviewsSectionProps {
  doctorId: string;
  doctorSlug: string;
  ratingInfo: DoctorRatingInfo;
  reviews?: readonly DoctorReviewItem[];
  canReview?: boolean;
  eligibilityMessage?: string;
  className?: string;
}

export interface DoctorReviewsListProps {
  ratingInfo: DoctorRatingInfo;
  reviews?: readonly DoctorReviewItem[];
  className?: string;
}

export interface DoctorReviewFormProps {
  doctorId: string;
  doctorSlug: string;
  canReview?: boolean;
  eligibilityMessage?: string;
  className?: string;
}

export interface DoctorReviewEligibilityNoticeProps {
  eligibilityMessage?: string;
  className?: string;
}

export interface DoctorReviewRatingPickerProps {
  rating: number;
  hoveredRating: number;
  onRatingChange: (rating: number) => void;
  onHoverChange: (rating: number) => void;
}

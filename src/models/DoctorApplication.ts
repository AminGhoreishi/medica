import mongoose, { Schema, type Model } from "mongoose";
import type { IDoctorApplication } from "@/types";

const DoctorApplicationSchema = new Schema<IDoctorApplication>(
  {
    userId: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },
    fullName: {
      type: String,
      required: true,
      trim: true,
    },
    medicalCouncilCode: {
      type: String,
      required: true,
      trim: true,
      index: true,
    },
    specialty: {
      type: String,
      required: true,
      trim: true,
    },
    specialtySlug: {
      type: String,
      required: true,
      trim: true,
    },
    phone: {
      type: String,
      required: true,
      trim: true,
    },
    address: {
      type: String,
      required: true,
      trim: true,
    },
    visitFee: {
      type: Number,
      required: true,
      default: 0,
    },
    bioSummary: {
      type: String,
      trim: true,
    },
    status: {
      type: String,
      enum: ["pending", "approved", "rejected"],
      default: "pending",
      index: true,
    },
    rejectionReason: {
      type: String,
      trim: true,
    },
    reviewedBy: {
      type: Schema.Types.ObjectId,
      ref: "User",
    },
    reviewedAt: {
      type: Date,
    },
  },
  {
    timestamps: true,
  }
);

DoctorApplicationSchema.index({ userId: 1, status: 1 });

export const DoctorApplicationModel: Model<IDoctorApplication> =
  (mongoose.models.DoctorApplication as Model<IDoctorApplication>) ||
  mongoose.model<IDoctorApplication>("DoctorApplication", DoctorApplicationSchema);

export const DoctorApplication = DoctorApplicationModel;

import mongoose, { Schema, type Model } from "mongoose";
import type { IDoctor } from "@/types";

const DoctorSchema = new Schema<IDoctor>(
  {
    userId: {
      type: Schema.Types.ObjectId,
      ref: "User",
      index: true,
    },
    name: {
      type: String,
      required: true,
      trim: true,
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
      index: true,
    },
    rating: {
      type: String,
      default: "۵.۰",
      trim: true,
    },
    ratingValue: {
      type: Number,
      default: 5.0,
      index: true,
    },
    reviewCount: {
      type: String,
      default: "۰",
      trim: true,
    },
    reviewCountValue: {
      type: Number,
      default: 0,
      index: true,
    },
    location: {
      type: String,
      required: true,
      trim: true,
    },
    firstAvailableDate: {
      type: String,
      default: "اولین نوبت: فردا",
      trim: true,
    },
    imageUrl: {
      type: String,
      required: true,
      trim: true,
    },
    slug: {
      type: String,
      required: true,
      unique: true,
      trim: true,
      index: true,
    },
    medicalCouncilCode: {
      type: String,
      trim: true,
    },
    bioSummary: {
      type: String,
      trim: true,
    },
    bioFull: {
      type: String,
      trim: true,
    },
    phone: {
      type: String,
      trim: true,
    },
    address: {
      type: String,
      trim: true,
    },
    visitFee: {
      type: Number,
      default: 0,
    },
    galleryImages: [
      {
        id: { type: String, required: true },
        url: { type: String, required: true },
        title: { type: String },
      },
    ],
    isVerified: {
      type: Boolean,
      default: true,
    },
  },
  {
    timestamps: true,
  }
);

DoctorSchema.index({ name: "text", specialty: "text", location: "text" });

export const DoctorModel: Model<IDoctor> =
  (mongoose.models.Doctor as Model<IDoctor>) || mongoose.model<IDoctor>("Doctor", DoctorSchema);

export const Doctor = DoctorModel;

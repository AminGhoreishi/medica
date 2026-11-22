import mongoose, { Schema, type Model } from "mongoose";
import type { ISpecialty } from "@/types";

const SpecialtySchema = new Schema<ISpecialty>(
  {
    title: {
      type: String,
      required: true,
      trim: true,
      index: true,
    },
    slug: {
      type: String,
      required: true,
      unique: true,
      trim: true,
      lowercase: true,
      index: true,
    },
    category: {
      type: String,
      required: true,
      trim: true,
      index: true,
    },
    description: {
      type: String,
      trim: true,
      default: "",
    },
    subspecialties: {
      type: [String],
      default: [],
    },
    iconName: {
      type: String,
      trim: true,
      default: "cardiology",
    },
    imageUrl: {
      type: String,
      trim: true,
    },
    bgColorClass: {
      type: String,
      trim: true,
      default: "bg-cyan-50",
    },
    textColorClass: {
      type: String,
      trim: true,
      default: "text-[#0096a6]",
    },
    borderColorClass: {
      type: String,
      trim: true,
      default: "hover:border-[#0096a6]",
    },
    letter: {
      type: String,
      required: true,
      trim: true,
      index: true,
    },
    isPopular: {
      type: Boolean,
      default: false,
      index: true,
    },
    isActive: {
      type: Boolean,
      default: true,
      index: true,
    },
    order: {
      type: Number,
      default: 0,
      index: true,
    },
    doctorCount: {
      type: Number,
      default: 0,
    },
  },
  {
    timestamps: true,
  }
);

SpecialtySchema.index({ title: "text", description: "text", subspecialties: "text" });

export const SpecialtyModel: Model<ISpecialty> =
  (mongoose.models.Specialty as Model<ISpecialty>) ||
  mongoose.model<ISpecialty>("Specialty", SpecialtySchema);

export const Specialty = SpecialtyModel;

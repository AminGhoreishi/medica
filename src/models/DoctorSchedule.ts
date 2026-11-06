import mongoose, { Schema, type Model } from "mongoose";
import type { IDoctorSchedule } from "@/types";

const ShiftSchema = new Schema(
  {
    startTime: {
      type: String,
      required: true,
      trim: true,
    },
    endTime: {
      type: String,
      required: true,
      trim: true,
    },
  },
  { _id: false }
);

const DayScheduleSchema = new Schema(
  {
    id: {
      type: String,
      required: true,
      enum: ["saturday", "sunday", "monday", "tuesday", "wednesday", "thursday", "friday"],
    },
    dayName: {
      type: String,
      required: true,
      trim: true,
    },
    isActive: {
      type: Boolean,
      default: true,
    },
    shifts: {
      type: [ShiftSchema],
      default: [],
    },
  },
  { _id: false }
);

const VacationSchema = new Schema(
  {
    id: {
      type: String,
      required: true,
      trim: true,
    },
    date: {
      type: String,
      required: true,
      trim: true,
    },
    reason: {
      type: String,
      trim: true,
      default: "",
    },
  },
  { _id: false }
);

const GeneralSettingsSchema = new Schema(
  {
    visitDurationMinutes: {
      type: Number,
      required: true,
      default: 20,
      min: 5,
      max: 120,
    },
    gapMinutes: {
      type: Number,
      default: 5,
      min: 0,
      max: 60,
    },
    maxPatientsPerSlot: {
      type: Number,
      default: 1,
      min: 1,
      max: 10,
    },
  },
  { _id: false }
);

const DoctorScheduleSchema = new Schema<IDoctorSchedule>(
  {
    doctorId: {
      type: Schema.Types.ObjectId,
      ref: "Doctor",
      required: true,
      unique: true,
      index: true,
    },
    generalSettings: {
      type: GeneralSettingsSchema,
      required: true,
    },
    days: {
      type: [DayScheduleSchema],
      default: [],
    },
    vacations: {
      type: [VacationSchema],
      default: [],
    },
    isBookingActive: {
      type: Boolean,
      default: true,
    },
  },
  {
    timestamps: true,
  }
);

export const DoctorScheduleModel: Model<IDoctorSchedule> =
  (mongoose.models.DoctorSchedule as Model<IDoctorSchedule>) ||
  mongoose.model<IDoctorSchedule>("DoctorSchedule", DoctorScheduleSchema);

export const DoctorSchedule = DoctorScheduleModel;


import mongoose, { Schema, type Model } from "mongoose";
import type { IAppointment } from "@/types";

const AppointmentSchema = new Schema<IAppointment>(
  {
    doctorId: {
      type: Schema.Types.ObjectId,
      ref: "Doctor",
      required: true,
      index: true,
    },
    userId: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: false,
      index: true,
    },
    patientName: {
      type: String,
      required: true,
      trim: true,
    },
    patientPhone: {
      type: String,
      required: true,
      trim: true,
    },
    nationalCode: {
      type: String,
      trim: true,
    },
    serviceType: {
      type: String,
      default: "ویزیت عمومی",
      trim: true,
    },
    appointmentDate: {
      type: Date,
      required: true,
      index: true,
    },
    jalaliDate: {
      type: String,
      required: true,
      trim: true,
    },
    timeSlot: {
      type: String,
      required: true,
      trim: true,
    },
    status: {
      type: String,
      enum: ["pending", "confirmed", "cancelled", "cancel-request", "completed", "no-show"],
      default: "pending",
      index: true,
    },
    trackingCode: {
      type: String,
      required: true,
      unique: true,
      trim: true,
      index: true,
    },
    fee: {
      type: Number,
      default: 0,
    },
    paymentStatus: {
      type: String,
      enum: ["unpaid", "paid", "refunded", "pay_at_clinic"],
      default: "unpaid",
    },
    paymentRefId: {
      type: String,
      trim: true,
    },
    notes: {
      type: String,
      trim: true,
    },
    cancellationReason: {
      type: String,
      trim: true,
    },
    cancelledBy: {
      type: String,
      enum: ["patient", "doctor", "system"],
    },
    cancelledAt: {
      type: Date,
    },
  },
  {
    timestamps: true,
  }
);

AppointmentSchema.index(
  { doctorId: 1, appointmentDate: 1, timeSlot: 1 },
  {
    unique: true,
    partialFilterExpression: { status: { $in: ["confirmed", "pending"] } },
  }
);

export const AppointmentModel: Model<IAppointment> =
  (mongoose.models.Appointment as Model<IAppointment>) ||
  mongoose.model<IAppointment>("Appointment", AppointmentSchema);

export const Appointment = AppointmentModel;

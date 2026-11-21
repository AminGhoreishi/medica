import type { Types } from "mongoose";
import type { IDoctor } from "./doctors.types";

export type AppointmentQueryFilter = Record<string, unknown>;

export type AppointmentStatus =
  "pending" | "confirmed" | "cancelled" | "cancel-request" | "completed" | "no-show";

export type AppointmentPaymentStatus = "unpaid" | "paid" | "refunded" | "pay_at_clinic";

export type AppointmentCancelledBy = "patient" | "doctor" | "system";

export interface IAppointment {
  _id?: Types.ObjectId;
  doctorId: Types.ObjectId;
  userId?: Types.ObjectId;
  patientName: string;
  patientPhone: string;
  nationalCode?: string;
  serviceType: string;
  appointmentDate: Date;
  jalaliDate: string;
  timeSlot: string;
  status: AppointmentStatus;
  trackingCode: string;
  fee: number;
  paymentStatus: AppointmentPaymentStatus;
  paymentRefId?: string;
  notes?: string;
  cancellationReason?: string;
  cancelledBy?: AppointmentCancelledBy;
  cancelledAt?: Date;
  createdAt?: Date;
  updatedAt?: Date;
}

export interface PopulatedAppointment extends Omit<IAppointment, "doctorId" | "_id"> {
  _id: Types.ObjectId | string;
  doctorId?: IDoctor;
}

export interface BookingFormData {
  patientName: string;
  patientPhone: string;
  nationalCode?: string;
  notes?: string;
}

export interface CreateAppointmentInput extends BookingFormData {
  doctorSlug: string;
  jalaliDate: string;
  timeSlot: string;
}

export interface CreateAppointmentResult {
  trackingCode: string;
}

export interface BookedSlotItem {
  jalaliDate: string;
  timeSlot: string;
}

export interface CancelAppointmentInput {
  appointmentId: string;
  reason?: string;
}
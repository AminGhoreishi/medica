import type { Types } from "mongoose";
import type { BaseComponentProps } from "./common.types";

export type DoctorApplicationStatus = "pending" | "approved" | "rejected";

export interface IDoctorApplication {
  _id: Types.ObjectId | string;
  userId: Types.ObjectId | string;
  fullName: string;
  medicalCouncilCode: string;
  specialty: string;
  specialtySlug: string;
  phone: string;
  address: string;
  visitFee: number;
  bioSummary?: string;
  status: DoctorApplicationStatus;
  rejectionReason?: string;
  reviewedBy?: Types.ObjectId | string;
  reviewedAt?: Date;
  createdAt?: Date;
  updatedAt?: Date;
}

export interface UserDoctorApplicationView {
  id: string;
  fullName: string;
  medicalCouncilCode: string;
  specialty: string;
  specialtySlug: string;
  phone: string;
  address: string;
  visitFee: number;
  bioSummary?: string;
  status: DoctorApplicationStatus;
  rejectionReason?: string;
  createdAt: string;
}

export interface UserDashboardApplicationStatusCardProps extends BaseComponentProps {
  application: UserDoctorApplicationView;
}

export interface UserDashboardApplicationDetailsProps extends BaseComponentProps {
  application: UserDoctorApplicationView;
}

import type { Types } from "mongoose";
import type { UseFormRegister, FieldErrors } from "react-hook-form";
import type { BaseComponentProps } from "./common.types";

export type ContactMessageStatus = "pending" | "read" | "replied" | "archived";

export interface IContactMessage {
  _id?: Types.ObjectId;
  userId?: Types.ObjectId;
  fullName: string;
  phone: string;
  subject: string;
  message: string;
  status: ContactMessageStatus;
  adminNote?: string;
  createdAt?: Date;
  updatedAt?: Date;
}

export type ContactInfoIconType = "phone" | "mail" | "map-pin" | "clock";

export interface ContactInfoItem {
  id: string;
  title: string;
  description: string;
  value: string;
  href?: string;
  iconType: ContactInfoIconType;
}

export interface ContactFaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface ContactSubjectOption {
  id: string;
  label: string;
}

export interface ContactFormData {
  fullName: string;
  phone: string;
  subject: string;
  message: string;
}

export type SubmitContactMessageInput = ContactFormData;

export type ContactHeaderProps = BaseComponentProps;

export interface ContactInfoCardsProps extends BaseComponentProps {
  items?: readonly ContactInfoItem[];
}

export type ContactFormProps = BaseComponentProps;

export interface ContactFormSuccessProps extends BaseComponentProps {
  onReset: () => void;
}

export interface UseContactFormReturn {
  register: UseFormRegister<ContactFormData>;
  handleSubmit: (e?: React.BaseSyntheticEvent) => Promise<void>;
  errors: FieldErrors<ContactFormData>;
  isSubmitting: boolean;
  isSuccess: boolean;
  submitError: string | null;
  resetSuccess: () => void;
}

export interface ContactFaqSectionProps extends BaseComponentProps {
  items?: readonly ContactFaqItem[];
}

export type ContactContainerProps = BaseComponentProps;
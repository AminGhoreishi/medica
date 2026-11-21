"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { contactMessageSchema } from "../schemas";
import { submitContactMessageAction } from "../actions";
import type { ContactFormData, UseContactFormReturn } from "@/types";

export const useContactForm = (): UseContactFormReturn => {
  const [isSuccess, setIsSuccess] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactMessageSchema),
    defaultValues: {
      fullName: "",
      phone: "",
      subject: "appointment",
      message: "",
    },
  });

  const onSubmitHandler = async (data: ContactFormData) => {
    setSubmitError(null);

    const res = await submitContactMessageAction(data);

    if (!res.success) {
      setSubmitError(res.message || "خطایی در ثبت پیام رخ داد.");
      return;
    }

    setIsSuccess(true);
    reset();
  };

  const resetSuccess = () => {
    setIsSuccess(false);
  };

  return {
    register,
    handleSubmit: handleSubmit(onSubmitHandler),
    errors,
    isSubmitting,
    isSuccess,
    submitError,
    resetSuccess,
  };
};
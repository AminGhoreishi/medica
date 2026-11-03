"use client";

import { LuChevronLeft, LuCheck, LuX } from "react-icons/lu";
import type { DoctorAppointmentCardActionsProps } from "@/types";

export const DoctorAppointmentCardActions = ({
  appointmentId,
  status,
  className,
}: DoctorAppointmentCardActionsProps) => {
  const handleViewDetails = () => {
    console.log("View details:", appointmentId);
  };

  const handleApproveCancel = () => {
    console.log("Approve cancel:", appointmentId);
  };

  const handleRejectCancel = () => {
    console.log("Reject cancel:", appointmentId);
  };

  if (status === "cancel-request") {
    return (
      <div className={`flex items-center gap-2 ${className ?? ""}`}>
        <button
          type="button"
          onClick={handleApproveCancel}
          className="inline-flex items-center gap-1.5 rounded-full bg-emerald-600 px-4 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-emerald-700 active:bg-emerald-800 cursor-pointer"
        >
          تأیید درخواست
          <LuCheck className="w-3.5 h-3.5" />
        </button>
        <button
          type="button"
          onClick={handleRejectCancel}
          className="inline-flex items-center gap-1.5 rounded-full bg-amber-500 px-4 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-amber-600 active:bg-amber-700 cursor-pointer"
        >
          <LuX className="w-3.5 h-3.5" />
          رد درخواست
        </button>
      </div>
    );
  }

  return (
    <button
      type="button"
      onClick={handleViewDetails}
      className={`inline-flex items-center gap-1.5 rounded-full border border-blue-200 bg-blue-50 px-4 py-1.5 text-xs font-medium text-blue-600 transition-colors hover:bg-blue-100 active:bg-blue-150 cursor-pointer ${className ?? ""}`}
    >
      مشاهده جزئیات
      <LuChevronLeft className="w-3.5 h-3.5" />
    </button>
  );
};

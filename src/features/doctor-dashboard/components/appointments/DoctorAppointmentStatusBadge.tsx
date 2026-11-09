import { LuCheck, LuX } from "react-icons/lu";
import type { DoctorAppointmentStatusBadgeProps, DoctorAppointmentStatus } from "@/types";

const STATUS_CONFIG: Record<
  DoctorAppointmentStatus,
  { label: string; containerClass: string; iconType: "check" | "x" }
> = {
  confirmed: {
    label: "تایید شده",
    containerClass: "bg-emerald-50 text-emerald-700 border-emerald-200",
    iconType: "check",
  },
  completed: {
    label: "ویزیت شده",
    containerClass: "bg-teal-50 text-teal-700 border-teal-200",
    iconType: "check",
  },
  pending: {
    label: "در انتظار تایید",
    containerClass: "bg-blue-50 text-blue-700 border-blue-200",
    iconType: "check",
  },
  "cancel-request": {
    label: "درخواست لغو (در انتظار تایید مدیر)",
    containerClass: "bg-amber-50 text-amber-700 border-amber-200",
    iconType: "check",
  },
  cancelled: {
    label: "لغو شده",
    containerClass: "bg-red-50 text-red-700 border-red-200",
    iconType: "x",
  },
  "no-show": {
    label: "عدم مراجعه",
    containerClass: "bg-slate-50 text-slate-600 border-slate-200",
    iconType: "x",
  },
};

export const DoctorAppointmentStatusBadge = ({
  status,
  className,
}: DoctorAppointmentStatusBadgeProps) => {
  const config = STATUS_CONFIG[status];
  const IconComponent = config.iconType === "check" ? LuCheck : LuX;

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-medium ${
        config.containerClass
      } ${className ?? ""}`}
    >
      {config.label}
      <IconComponent className="w-3.5 h-3.5" />
    </span>
  );
};

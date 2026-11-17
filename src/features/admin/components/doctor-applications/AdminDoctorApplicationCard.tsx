import {
  LuClock,
  LuCircleCheck,
  LuCircleX,
  LuStethoscope,
} from "react-icons/lu";
import {
  Card,
  CardHeader,
  CardTitle,
  CardContent,
} from "@/components/ui";
import { AdminDoctorApplicationDetails } from "./AdminDoctorApplicationDetails";
import { AdminDoctorApplicationActions } from "./AdminDoctorApplicationActions";
import { cn } from "@/lib/utils";
import type { AdminDoctorApplicationCardProps } from "@/types";

export const AdminDoctorApplicationCard = ({
  application,
  onActionSuccess,
  className,
}: AdminDoctorApplicationCardProps) => {
  const isApplicationPending = application.status === "pending";
  const isApproved = application.status === "approved";
  const isRejected = application.status === "rejected";

  return (
    <Card className={cn("border border-slate-100 shadow-xs", className)} dir="rtl">
      <CardHeader className="flex flex-row items-start justify-between gap-4 pb-3">
        <div className="flex items-center gap-3">
          <div className="size-11 rounded-2xl bg-slate-100 flex items-center justify-center text-slate-700 font-bold text-sm shrink-0">
            {application.fullName.slice(0, 1)}
          </div>
          <div className="flex flex-col gap-0.5">
            <CardTitle className="text-base">{application.fullName}</CardTitle>
            <span className="text-xs text-slate-500 flex items-center gap-1">
              <LuStethoscope className="size-3.5 text-cyan-700" />
              {application.specialty}
            </span>
          </div>
        </div>

        <span
          className={cn(
            "px-2.5 py-1 rounded-full text-xs font-bold border flex items-center gap-1 shrink-0",
            isApplicationPending && "bg-amber-50 text-amber-700 border-amber-200",
            isApproved && "bg-emerald-50 text-emerald-700 border-emerald-200",
            isRejected && "bg-rose-50 text-rose-700 border-rose-200"
          )}
        >
          {isApplicationPending && <LuClock className="size-3.5" />}
          {isApproved && <LuCircleCheck className="size-3.5" />}
          {isRejected && <LuCircleX className="size-3.5" />}
          {isApplicationPending && "در انتظار بررسی"}
          {isApproved && "تأیید شده"}
          {isRejected && "رد شده"}
        </span>
      </CardHeader>

      <CardContent className="space-y-3 pt-0">
        <AdminDoctorApplicationDetails application={application} />

        {isRejected && application.rejectionReason && (
          <p className="text-xs text-rose-600 bg-rose-50 border border-rose-100 p-2 rounded-xl">
            علت رد: {application.rejectionReason}
          </p>
        )}

        {isApplicationPending && (
          <AdminDoctorApplicationActions
            applicationId={application.id}
            onSuccess={onActionSuccess}
          />
        )}
      </CardContent>
    </Card>
  );
};

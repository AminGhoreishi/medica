import Image from "next/image";
import { LuCircleCheck, LuBan, LuStethoscope } from "react-icons/lu";
import {
  Card,
  CardHeader,
  CardTitle,
  CardContent,
} from "@/components/ui";
import { AdminDoctorDetails } from "./AdminDoctorDetails";
import { AdminDoctorActions } from "./AdminDoctorActions";
import { cn } from "@/lib/utils";
import type { AdminDoctorCardProps } from "@/types";

export const AdminDoctorCard = ({
  doctor,
  onActionSuccess,
  className,
}: AdminDoctorCardProps) => {
  return (
    <Card className={cn("border border-slate-100 shadow-xs", className)} dir="rtl">
      <CardHeader className="flex flex-row items-start justify-between gap-4 pb-3">
        <div className="flex items-center gap-3">
          {doctor.imageUrl ? (
            <div className="relative size-12 rounded-2xl overflow-hidden bg-slate-100 shrink-0 border border-slate-100">
              <Image
                src={doctor.imageUrl}
                alt={doctor.name}
                fill
                className="object-cover"
                sizes="48px"
              />
            </div>
          ) : (
            <div className="size-12 rounded-2xl bg-cyan-50 text-[#0096a6] flex items-center justify-center font-bold text-sm shrink-0">
              {doctor.name.slice(0, 1)}
            </div>
          )}
          <div className="flex flex-col gap-0.5">
            <CardTitle className="text-base">{doctor.name}</CardTitle>
            <span className="text-xs text-slate-500 flex items-center gap-1">
              <LuStethoscope className="size-3.5 text-cyan-700" />
              {doctor.specialty}
            </span>
          </div>
        </div>

        <span
          className={cn(
            "px-2.5 py-1 rounded-full text-xs font-bold border flex items-center gap-1 shrink-0",
            doctor.isVerified
              ? "bg-emerald-50 text-emerald-700 border-emerald-200"
              : "bg-amber-50 text-amber-700 border-amber-200"
          )}
        >
          {doctor.isVerified ? (
            <>
              <LuCircleCheck className="size-3.5" />
              فعال
            </>
          ) : (
            <>
              <LuBan className="size-3.5" />
              معلق
            </>
          )}
        </span>
      </CardHeader>

      <CardContent className="space-y-3 pt-0">
        <AdminDoctorDetails doctor={doctor} />

        <AdminDoctorActions
          doctorId={doctor.id}
          isVerified={doctor.isVerified}
          doctorSlug={doctor.slug}
          onSuccess={onActionSuccess}
        />
      </CardContent>
    </Card>
  );
};

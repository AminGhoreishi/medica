import { LuShieldCheck, LuStethoscope, LuUser } from "react-icons/lu";
import {
  Card,
  CardHeader,
  CardTitle,
  CardContent,
} from "@/components/ui";
import { AdminUserDetails } from "./AdminUserDetails";
import { AdminUserActions } from "./AdminUserActions";
import { AdminUserDeleteButton } from "./AdminUserDeleteButton";
import { cn } from "@/lib/utils";
import type { AdminUserCardProps } from "@/types";

export const AdminUserCard = ({
  user,
  currentAdminId,
  onActionSuccess,
  className,
}: AdminUserCardProps) => {
  const isSelf = Boolean(currentAdminId && currentAdminId === user.id);
  const fullName = `${user.name} ${user.lastName}`.trim();

  return (
    <Card className={cn("border border-slate-100 shadow-xs", className)} dir="rtl">
      <CardHeader className="flex flex-row items-start justify-between gap-4 pb-3">
        <div className="flex items-center gap-3">
          <div
            className={cn(
              "size-12 rounded-2xl flex items-center justify-center font-bold text-sm text-white shrink-0 shadow-xs",
              user.role === "admin"
                ? "bg-linear-to-tr from-slate-900 via-indigo-950 to-indigo-800"
                : user.role === "doctor"
                ? "bg-linear-to-tr from-[#0096a6] to-cyan-500"
                : "bg-linear-to-tr from-slate-600 to-slate-400"
            )}
          >
            {user.name.slice(0, 1)}
          </div>

          <div className="flex flex-col gap-0.5">
            <CardTitle className="text-base">{fullName}</CardTitle>
            <span className="text-xs text-slate-500 font-dana ss02" dir="ltr">
              {user.phone}
            </span>
          </div>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <span
            className={cn(
              "px-2.5 py-1 rounded-full text-xs font-bold border flex items-center gap-1",
              user.role === "admin" && "bg-indigo-50 text-indigo-700 border-indigo-200",
              user.role === "doctor" && "bg-cyan-50 text-cyan-700 border-cyan-200",
              user.role === "user" && "bg-slate-50 text-slate-700 border-slate-200"
            )}
          >
            {user.role === "admin" && <LuShieldCheck className="size-3.5" />}
            {user.role === "doctor" && <LuStethoscope className="size-3.5" />}
            {user.role === "user" && <LuUser className="size-3.5" />}
            {user.role === "admin" && "مدیر ارشد"}
            {user.role === "doctor" && "پزشک"}
            {user.role === "user" && "کاربر عادی"}
          </span>

          <AdminUserDeleteButton
            userId={user.id}
            userName={fullName}
            isSelf={isSelf}
            onSuccess={onActionSuccess}
          />
        </div>
      </CardHeader>

      <CardContent className="space-y-3 pt-0">
        <AdminUserDetails user={user} />

        <AdminUserActions
          userId={user.id}
          currentRole={user.role}
          isSelf={isSelf}
          onSuccess={onActionSuccess}
        />
      </CardContent>
    </Card>
  );
};


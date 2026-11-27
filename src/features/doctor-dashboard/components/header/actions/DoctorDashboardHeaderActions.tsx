"use client";

import { useState, useEffect } from "react";
import { getSession } from "next-auth/react";
import { DoctorDashboardNotificationBell } from "./DoctorDashboardNotificationBell";
import { DoctorDashboardProfileMenu } from "./DoctorDashboardProfileMenu";
import type { DoctorDashboardHeaderActionsProps, DoctorDashboardUser } from "@/types";

export const DoctorDashboardHeaderActions = ({
  className,
}: DoctorDashboardHeaderActionsProps) => {
  const [user, setUser] = useState<DoctorDashboardUser | null>(null);

  useEffect(() => {
    let isMounted = true;

    getSession().then((session) => {
      if (!isMounted || !session?.user?.name) {
        return;
      }

      const rawName = session.user.name.trim();
      const displayName = rawName.startsWith("دکتر") ? rawName : `دکتر ${rawName}`;

      setUser({
        name: displayName,
        title: "پزشک متخصص",
        avatarUrl: session.user.image || "/images/doctor-rezaei.jpg",
        unreadNotificationsCount: 0,
      });
    });

    return () => {
      isMounted = false;
    };
  }, []);

  if (!user) {
    return (
      <div className={`flex items-center gap-3 sm:gap-4 ${className ?? ""}`} dir="ltr">
        <div className="h-9 w-28 sm:w-36 rounded-xl bg-slate-100 animate-pulse" />
        <div className="h-6 w-px bg-slate-200" aria-hidden="true" />
        <div className="h-9 w-9 rounded-xl bg-slate-100 animate-pulse" />
      </div>
    );
  }

  return (
    <div className={`flex items-center gap-3 sm:gap-4 ${className ?? ""}`} dir="ltr">
      <DoctorDashboardProfileMenu user={user} />
      <div className="h-6 w-px bg-slate-200" aria-hidden="true" />
      <DoctorDashboardNotificationBell count={user.unreadNotificationsCount} />
    </div>
  );
};

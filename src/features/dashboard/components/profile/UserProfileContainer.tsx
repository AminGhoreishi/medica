import { getUserProfileData } from "../../services";
import { UserProfileHeader } from "./UserProfileHeader";
import { UserProfileForm } from "./UserProfileForm";
import { cn } from "@/lib/utils";
import type { UserProfileContainerProps } from "@/types";

export const UserProfileContainer = async ({
  className,
}: UserProfileContainerProps) => {
  const initialData = await getUserProfileData();

  const fullName = initialData
    ? `${initialData.name} ${initialData.lastName}`.trim()
    : "کاربر گرامی";

  return (
    <div className={cn("flex flex-col gap-6", className)} dir="rtl">
      <UserProfileHeader
        userName={fullName}
        userRole={initialData?.role}
        createdAt={initialData?.createdAt}
      />

      <UserProfileForm initialData={initialData} />
    </div>
  );
};

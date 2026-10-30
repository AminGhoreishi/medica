import type { DoctorMainContentProps } from "@/types";

export const DoctorMainContent = ({
  slug,
  className,
}: DoctorMainContentProps) => {
  return (
    <div className={className}>
      <div>Doctor Main Content: {slug}</div>
    </div>
  );
};


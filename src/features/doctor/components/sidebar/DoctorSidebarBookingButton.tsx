import Link from "next/link";
import type { DoctorSidebarBookingButtonProps } from "@/types";

export const DoctorSidebarBookingButton = ({
  href = "#booking",
}: DoctorSidebarBookingButtonProps) => {
  return (
    <Link
      href={href}
      className="w-full py-3 px-4 rounded-xl bg-[#0096a6] hover:bg-[#007f8c] active:bg-[#006e7a] text-white font-medium text-sm transition-all duration-200 text-center shadow-xs hover:shadow-md cursor-pointer block active:scale-[0.99] mt-1"
    >
      رزرو سریع نوبت
    </Link>
  );
};


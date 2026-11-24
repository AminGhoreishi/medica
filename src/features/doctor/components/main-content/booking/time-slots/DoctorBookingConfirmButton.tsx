import { LuCalendar } from "react-icons/lu";
import type { DoctorBookingConfirmButtonProps } from "@/types";

export const DoctorBookingConfirmButton = ({
  isDisabled = false,
  onConfirm,
  className,
}: DoctorBookingConfirmButtonProps) => {
  return (
    <button
      type="button"
      onClick={onConfirm}
      disabled={isDisabled}
      className={`w-full py-3.5 px-4 rounded-xl sm:rounded-2xl bg-blue-600 hover:bg-blue-700 active:bg-blue-800 disabled:bg-slate-200 disabled:text-slate-400 text-white font-bold text-sm sm:text-base transition-all duration-200 flex items-center justify-center gap-2 cursor-pointer disabled:cursor-not-allowed shadow-xs hover:shadow-md active:scale-[0.99] mt-2 select-none ${
        className ?? ""
      }`}
    >
      <span>تایید و ادامه فرآیند رزرو</span>
      <LuCalendar className="w-5 h-5 shrink-0" />
    </button>
  );
};

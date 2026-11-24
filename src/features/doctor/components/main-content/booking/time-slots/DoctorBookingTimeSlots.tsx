import type { DoctorBookingTimeSlotsProps } from "@/types";

export const DoctorBookingTimeSlots = ({
  selectedDateTitle,
  slots,
  selectedSlotId,
  onSelectSlot,
  className,
}: DoctorBookingTimeSlotsProps) => {
  return (
    <div className={`flex flex-col gap-3.5 pt-2 ${className ?? ""}`}>
      <div className="flex items-center gap-2 text-sm sm:text-base font-bold text-slate-800">
        <span>ساعت‌های آزاد</span>
        <span className="w-1.5 h-1.5 rounded-full bg-blue-600 shrink-0" />
        <span className="text-slate-700 font-semibold">{selectedDateTitle}</span>
      </div>

      {slots.length === 0 ? (
        <div className="py-6 px-4 text-center text-xs sm:text-sm text-slate-500 bg-slate-50 rounded-2xl border border-dashed border-slate-200">
          در این تاریخ نوبت آزادی برای رزرو وجود ندارد
        </div>
      ) : (
        <div
          className="flex flex-wrap items-center gap-2 sm:gap-2.5"
          role="radiogroup"
          aria-label="انتخاب ساعت نوبت"
        >
          {slots.map((slot) => {
            if (!slot.isAvailable) {
              return (
                <button
                  key={slot.id}
                  type="button"
                  disabled
                  aria-disabled="true"
                  title="این نوبت قبلاً رزرو شده است"
                  className="py-2 px-3.5 sm:px-4 rounded-xl text-xs sm:text-sm font-medium border border-slate-200 bg-slate-100 text-slate-400 line-through cursor-not-allowed select-none opacity-60"
                >
                  {slot.time}
                </button>
              );
            }

            const isSelected = slot.id === selectedSlotId;

            return (
              <button
                key={slot.id}
                type="button"
                role="radio"
                aria-checked={isSelected}
                onClick={() => onSelectSlot(slot.id)}
                className={`py-2 px-3.5 sm:px-4 rounded-xl text-xs sm:text-sm font-medium transition-all duration-150 cursor-pointer ${
                  isSelected
                    ? "bg-blue-600 text-white font-bold shadow-xs border border-blue-600"
                    : "bg-white border border-slate-200 text-slate-700 hover:border-blue-400 hover:text-blue-600 active:scale-95"
                }`}
              >
                {slot.time}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
};

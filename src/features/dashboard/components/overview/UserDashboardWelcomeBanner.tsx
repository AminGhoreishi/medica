import { getCurrentJalaaliDate, formatJalaaliFullText } from "@/utils";
import { LuCalendar } from "react-icons/lu";
import type { UserDashboardWelcomeBannerProps } from "@/types";

export const UserDashboardWelcomeBanner = ({
  userName,
  className,
}: UserDashboardWelcomeBannerProps) => {
  const today = getCurrentJalaaliDate();
  const todayFormatted = formatJalaaliFullText(today.dateStr);

  return (
    <div
      className={`flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-white p-5 sm:p-6 rounded-2xl border border-slate-100 shadow-xs ${
        className ?? ""
      }`}
    >
      <div>
        <h1 className="text-xl sm:text-2xl font-black text-slate-800 tracking-tight">
          سلام، {userName} عزیز خوش آمدید 👋
        </h1>
        <p className="text-xs sm:text-sm text-slate-500 mt-1">
          مدیریت نوبت‌ها، سوابق مراجعات، نسخه‌ها و دسترسی سریع به پزشکان متخصص
        </p>
      </div>

      <div className="self-start sm:self-center inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-xl bg-slate-50 text-slate-600 border border-slate-200/70 shrink-0">
        <LuCalendar className="w-3.5 h-3.5 text-[#0096a6]" />
        <span>امروز: {todayFormatted}</span>
      </div>
    </div>
  );
};

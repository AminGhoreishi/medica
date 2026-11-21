import { LuCircleCheck } from "react-icons/lu";
import { Button } from "@/components/ui";
import type { ContactFormSuccessProps } from "@/types";

export const ContactFormSuccess = ({
  onReset,
  className,
}: ContactFormSuccessProps) => {
  return (
    <div
      className={`p-6 rounded-2xl bg-emerald-50 border border-emerald-200/70 text-center space-y-2 ${
        className ?? ""
      }`}
      dir="rtl"
    >
      <LuCircleCheck className="size-10 text-emerald-600 mx-auto" />
      <h4 className="text-sm font-bold text-emerald-800">پیام شما با موفقیت ثبت شد</h4>
      <p className="text-xs text-emerald-600">
        کارشناسان پشتیبانی پزشک‌یاب پیام شما را بررسی کرده و به زودی پاسخ خواهند داد.
      </p>
      <Button
        type="button"
        variant="outline"
        size="sm"
        onClick={onReset}
        className="mt-3 text-xs bg-white text-emerald-700 border-emerald-300 hover:bg-emerald-100/50"
      >
        ارسال پیام جدید
      </Button>
    </div>
  );
};

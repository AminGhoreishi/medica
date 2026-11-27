import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from "@/components/ui";
import { CONTACT_FAQ_ITEMS } from "../../constants/contact.constants";
import type { ContactFaqSectionProps } from "@/types";

export const ContactFaqSection = ({
  items = CONTACT_FAQ_ITEMS,
  className,
}: ContactFaqSectionProps) => {
  return (
    <div className={`space-y-4 ${className ?? ""}`} dir="rtl">
      <div className="text-center space-y-1.5">
        <h2 className="text-xl sm:text-2xl font-bold text-slate-800">
          پرسش‌های پرتکرار پشتیبانی
        </h2>
        <p className="text-xs sm:text-sm text-slate-400">
          پاسخ به رایج‌ترین پرسش‌های کاربران درباره فرآیند نوبت‌دهی و خدمات پزشک‌یاب
        </p>
      </div>

      <Accordion type="single" collapsible className="space-y-3 max-w-3xl mx-auto">
        {items.map((item) => (
          <AccordionItem key={item.id} value={item.id}>
            <AccordionTrigger className="text-xs sm:text-sm font-bold text-slate-800">
              {item.question}
            </AccordionTrigger>
            <AccordionContent className="text-xs sm:text-sm text-slate-600 leading-relaxed pt-1 pb-4">
              {item.answer}
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </div>
  );
};

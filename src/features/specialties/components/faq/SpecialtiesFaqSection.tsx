import { LuCircleHelp } from "react-icons/lu";
import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from "@/components/ui";
import type { SpecialtiesFaqSectionProps } from "@/types";

export const SpecialtiesFaqSection = ({ faqs }: SpecialtiesFaqSectionProps) => {
  return (
    <section className="w-full max-w-4xl mx-auto flex flex-col gap-4">
      <div className="flex items-center gap-2 mb-2">
        <div className="w-8 h-8 rounded-xl bg-cyan-50 text-[#0096a6] flex items-center justify-center">
          <LuCircleHelp className="w-4 h-4" />
        </div>
        <div>
          <h2 className="text-base sm:text-lg font-bold text-slate-800">
            پرسش‌های متداول انتخاب تخصص
          </h2>
          <p className="text-xs text-slate-400">راهنمای نوبت‌دهی و انتخاب پزشک مناسب</p>
        </div>
      </div>

      <Accordion type="single" collapsible className="flex flex-col gap-3">
        {faqs.map((faq) => (
          <AccordionItem key={faq.id} value={faq.id}>
            <AccordionTrigger>{faq.question}</AccordionTrigger>
            <AccordionContent>{faq.answer}</AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </section>
  );
};

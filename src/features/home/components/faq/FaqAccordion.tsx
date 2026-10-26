"use client";

import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from "@/components/ui";
import type { FaqAccordionProps } from "@/types";

export const FaqAccordion = ({ items }: FaqAccordionProps) => {
  return (
    <Accordion type="single" collapsible className="flex flex-col gap-3.5">
      {items.map((item) => (
        <AccordionItem key={item.id} value={item.id}>
          <AccordionTrigger>{item.question}</AccordionTrigger>
          <AccordionContent>{item.answer}</AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  );
};

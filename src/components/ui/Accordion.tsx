"use client";

import * as React from "react";
import * as AccordionPrimitive from "@radix-ui/react-accordion";
import { LuPlus } from "react-icons/lu";
import { cn } from "@/lib/utils";

export const Accordion = AccordionPrimitive.Root;

export const AccordionItem = React.forwardRef<
  React.ElementRef<typeof AccordionPrimitive.Item>,
  React.ComponentPropsWithoutRef<typeof AccordionPrimitive.Item>
>(({ className, ...props }, ref) => (
  <AccordionPrimitive.Item
    ref={ref}
    className={cn(
      "bg-white rounded-2xl border border-slate-100 shadow-[0_2px_10px_-2px_rgba(0,0,0,0.03)] transition-all duration-300 hover:border-slate-200 data-[state=open]:border-[#0096a6]/30 data-[state=open]:shadow-md",
      className
    )}
    {...props}
  />
));
AccordionItem.displayName = "AccordionItem";

export const AccordionTrigger = React.forwardRef<
  React.ElementRef<typeof AccordionPrimitive.Trigger>,
  React.ComponentPropsWithoutRef<typeof AccordionPrimitive.Trigger>
>(({ className, children, ...props }, ref) => (
  <AccordionPrimitive.Header className="flex">
    <AccordionPrimitive.Trigger
      ref={ref}
      className={cn(
        "flex flex-1 items-center justify-between p-4 sm:p-5 text-right font-medium text-xs sm:text-sm text-slate-800 transition-all duration-300 cursor-pointer [&[data-state=open]>svg]:rotate-45 [&[data-state=open]>svg]:text-[#0096a6] data-[state=open]:text-[#0096a6]",
        className
      )}
      {...props}
    >
      <span className="leading-relaxed">{children}</span>
      <LuPlus className="h-4 w-4 shrink-0 text-slate-400 transition-transform duration-300 ease-out" />
    </AccordionPrimitive.Trigger>
  </AccordionPrimitive.Header>
));
AccordionTrigger.displayName = AccordionPrimitive.Trigger.displayName;

export const AccordionContent = React.forwardRef<
  React.ElementRef<typeof AccordionPrimitive.Content>,
  React.ComponentPropsWithoutRef<typeof AccordionPrimitive.Content>
>(({ className, children, ...props }, ref) => (
  <AccordionPrimitive.Content
    ref={ref}
    className={cn(
      "accordion-content overflow-hidden text-xs sm:text-sm text-slate-500 leading-relaxed data-[state=closed]:animate-accordion-up data-[state=open]:animate-accordion-down",
      className
    )}
    {...props}
  >
    <div className="px-5 pb-5 pt-1 border-t border-slate-100/70 mt-0.5">
      {children}
    </div>
  </AccordionPrimitive.Content>
));
AccordionContent.displayName = AccordionPrimitive.Content.displayName;

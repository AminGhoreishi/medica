import * as React from "react";
import { cn } from "@/lib/utils";
import type { ButtonProps, ButtonVariant, ButtonSize } from "@/types";

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  default: "bg-[#0096a6] text-white hover:bg-[#008394] active:bg-[#007382] shadow-xs",
  destructive: "bg-rose-600 text-white hover:bg-rose-700 active:bg-rose-800 shadow-xs",
  outline: "border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 active:bg-slate-100 shadow-2xs",
  secondary: "bg-slate-100 text-slate-800 hover:bg-slate-200 active:bg-slate-300",
  ghost: "hover:bg-slate-100 text-slate-700 hover:text-slate-900",
  link: "text-[#0096a6] underline-offset-4 hover:underline p-0 h-auto",
};

const SIZE_CLASSES: Record<ButtonSize, string> = {
  default: "h-10 px-4 py-2 text-xs sm:text-sm",
  sm: "h-8.5 rounded-lg px-3 text-xs",
  lg: "h-12 rounded-2xl px-6 text-sm sm:text-base font-bold",
  icon: "size-10 rounded-xl",
};

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      className,
      variant = "default",
      size = "default",
      isLoading = false,
      disabled,
      children,
      ...props
    },
    ref
  ) => {
    return (
      <button
        ref={ref}
        disabled={disabled || isLoading}
        className={cn(
          "inline-flex items-center justify-center gap-2 rounded-xl font-semibold transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500/20 disabled:pointer-events-none disabled:opacity-50 cursor-pointer select-none",
          VARIANT_CLASSES[variant],
          SIZE_CLASSES[size],
          className
        )}
        {...props}
      >
        {isLoading && (
          <span className="size-4 animate-spin rounded-full border-2 border-current border-t-transparent shrink-0" />
        )}
        {children}
      </button>
    );
  }
);

Button.displayName = "Button";

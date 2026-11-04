import type { BaseComponentProps } from "@/types";

export const AuthButtonSkeleton = ({ className }: BaseComponentProps) => {
  return (
    <div
      aria-hidden="true"
      className={`h-[38px] w-32 bg-slate-100 border border-slate-200/60 rounded-xl animate-pulse ${
        className ?? ""
      }`}
    />
  );
};


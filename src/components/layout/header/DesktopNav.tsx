import { Suspense } from "react";
import { DesktopNavItems } from "./DesktopNavItems";
import { DesktopNavFallback } from "./DesktopNavFallback";
import type { DesktopNavProps } from "@/types";

export const DesktopNav = ({ items, className }: DesktopNavProps) => {
  return (
    <nav className={`hidden lg:flex items-center gap-8 h-full ${className ?? ""}`}>
      <Suspense fallback={<DesktopNavFallback items={items} />}>
        <DesktopNavItems items={items} />
      </Suspense>
    </nav>
  );
};

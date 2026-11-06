"use client";

import { Suspense } from "react";
import { DoctorsSidebar } from "../sidebar";
import { DoctorsList } from "../doctors-list";
import type { DoctorsContainerProps } from "@/types";

export const DoctorsContainer = ({ className }: DoctorsContainerProps) => {
  return (
    <div
      className={`w-full grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start ${
        className ?? ""
      }`}
      dir="rtl"
    >
      <aside className="lg:col-span-4 xl:col-span-3 w-full lg:sticky lg:top-24">
        <Suspense fallback={null}>
          <DoctorsSidebar />
        </Suspense>
      </aside>

      <section className="lg:col-span-8 xl:col-span-9 w-full">
        <Suspense fallback={null}>
          <DoctorsList />
        </Suspense>
      </section>
    </div>
  );
};

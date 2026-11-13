import { Header, Footer } from "@/components";
import type { WithChildrenProps } from "@/types";

export default function DashboardLayout({ children }: WithChildrenProps) {
  return (
    <div className="min-h-screen flex flex-col bg-slate-50/70" dir="rtl">
      <Header />
      <main className="flex-1 py-8 px-4 sm:px-6 lg:px-8">{children}</main>
      <Footer />
    </div>
  );
}

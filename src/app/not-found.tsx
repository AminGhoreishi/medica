import { Header, Footer } from "@/components";
import { NotFoundView } from "@/features/not-found";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "صفحه مورد نظر یافت نشد | پزشک‌یاب",
  description: "متأسفانه صفحه‌ای که به دنبال آن بودید یافت نشد.",
};

export default function NotFound() {
  return (
    <>
      <Header />
      <NotFoundView />
      <Footer />
    </>
  );
}

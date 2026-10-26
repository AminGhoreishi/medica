import type { Metadata } from "next";
import { Header, Footer } from "@/components/layout";
import { danaFont, morabbaFont } from "@/lib";
import "./globals.css";

export const metadata: Metadata = {
  title: "پزشک‌یاب",
  description: "سامانه جامع نوبت‌دهی و جستجوی پزشکان و مراکز درمانی",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="fa"
      dir="rtl"
      className={`${danaFont.variable} ${morabbaFont.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col font-sans">
        <Header />
        <div className="flex-1">{children}</div>
        <Footer />
      </body>
    </html>
  );
}

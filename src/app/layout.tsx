import type { Metadata } from "next";
import NextTopLoader from "nextjs-toploader";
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
        <NextTopLoader
          color="#2563eb"
          initialPosition={0.08}
          crawlSpeed={200}
          height={3}
          crawl={true}
          showSpinner={false}
          easing="ease"
          speed={200}
          shadow="0 0 10px #2563eb,0 0 5px #2563eb"
        />
        <div className="flex-1">{children}</div>
      </body>
    </html>
  );
}

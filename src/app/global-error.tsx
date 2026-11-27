"use client";

import { useEffect } from "react";
import { danaFont, morabbaFont } from "@/lib/fonts";
import { ErrorView } from "@/components/layout/ErrorView";
import type { AppErrorProps } from "@/types";
import "./globals.css";

export default function GlobalError({ error, reset }: AppErrorProps) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <html
      lang="fa"
      dir="rtl"
      className={`${danaFont.variable} ${morabbaFont.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col font-sans bg-slate-50">
        <div className="flex-1">
          <ErrorView digest={error.digest} onReset={reset} isGlobal />
        </div>
      </body>
    </html>
  );
}

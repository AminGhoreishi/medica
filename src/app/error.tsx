"use client";

import { useEffect } from "react";
import { ErrorView } from "@/components/layout/ErrorView";
import type { AppErrorProps } from "@/types";

export default function AppError({ error, reset }: AppErrorProps) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return <ErrorView digest={error.digest} onReset={reset} />;
}

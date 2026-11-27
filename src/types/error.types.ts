import type { BaseComponentProps } from "./common.types";

export interface AppErrorProps {
  error: Error & { digest?: string };
  reset: () => void;
}

export interface ErrorViewProps extends BaseComponentProps {
  title?: string;
  description?: string;
  digest?: string;
  homeHref?: string;
  homeLabel?: string;
  isGlobal?: boolean;
  onReset?: () => void;
}

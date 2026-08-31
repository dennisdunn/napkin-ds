import * as React from "react";
export interface ToastProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "style"> {
  /** Traffic lights: ok = go, warn = caution, error = stop. info is ink, not a light. */
  tone?: "info" | "ok" | "warn" | "error";
  title?: React.ReactNode;
  /** Optional trailing control, usually a ghost Button. */
  action?: React.ReactNode;
  onDismiss?: () => void;
  style?: React.CSSProperties;
}
export declare function Toast(props: ToastProps): React.ReactElement;

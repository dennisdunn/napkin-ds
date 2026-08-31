import * as React from "react";
export interface StatusDotProps extends Omit<React.HTMLAttributes<HTMLSpanElement>, "style"> {
  /** stop = blocked/failing, caution = at risk/pending, go = on track/done. */
  status?: "stop" | "caution" | "go";
  /** Overrides the default word ("Blocked" / "At risk" / "On track"). */
  label?: string;
  size?: number;
  showLabel?: boolean;
  style?: React.CSSProperties;
}
export declare function StatusDot(props: StatusDotProps): React.ReactElement;

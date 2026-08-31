import * as React from "react";
export interface DividerProps extends Omit<React.HTMLAttributes<HTMLElement>, "style"> {
  /** Optional centred caption, rendered small-caps. */
  label?: string;
  tone?: "ink" | "soft" | "hair";
  style?: React.CSSProperties;
}
export declare function Divider(props: DividerProps): React.ReactElement;

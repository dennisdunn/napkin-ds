import * as React from "react";
export interface StampProps extends Omit<React.HTMLAttributes<HTMLSpanElement>, "style"> {
  tone?: "red" | "ink";
  tilt?: number;
  size?: "sm" | "md";
  style?: React.CSSProperties;
}
export declare function Stamp(props: StampProps): React.ReactElement;

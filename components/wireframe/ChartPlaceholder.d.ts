import * as React from "react";
export interface ChartPlaceholderProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "style"> {
  kind?: "bars" | "line" | "area";
  height?: number;
  /** Small caption top-right, e.g. "shape only". */
  label?: string;
  style?: React.CSSProperties;
}
export declare function ChartPlaceholder(props: ChartPlaceholderProps): React.ReactElement;

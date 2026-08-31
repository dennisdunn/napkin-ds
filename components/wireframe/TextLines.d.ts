import * as React from "react";
export interface TextLinesProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "style"> {
  lines?: number;
  width?: number | string;
  /** Width of the ragged last line. */
  lastWidth?: number | string;
  gap?: number;
  tone?: "soft" | "ink";
  style?: React.CSSProperties;
}
export declare function TextLines(props: TextLinesProps): React.ReactElement;

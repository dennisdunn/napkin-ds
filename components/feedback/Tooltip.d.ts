import * as React from "react";
export interface TooltipProps extends Omit<React.HTMLAttributes<HTMLSpanElement>, "content" | "style"> {
  content: React.ReactNode;
  placement?: "top" | "bottom";
  style?: React.CSSProperties;
}
export declare function Tooltip(props: TooltipProps): React.ReactElement;

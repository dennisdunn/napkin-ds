import * as React from "react";
export interface HeadingProps extends Omit<React.HTMLAttributes<HTMLHeadingElement>, "style"> {
  /** 1 = page title (Caveat 46), 2 = section (Caveat 26), 3 = card (Kalam 17), 4 = label (Kalam 13). */
  level?: 1 | 2 | 3 | 4;
  /** Hand-underline the heading. */
  underline?: boolean;
  /** Highlighter swipe behind the text. */
  marker?: boolean;
  style?: React.CSSProperties;
}
export declare function Heading(props: HeadingProps): React.ReactElement;

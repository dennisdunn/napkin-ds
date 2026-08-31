import * as React from "react";
export interface IconProps extends React.HTMLAttributes<HTMLSpanElement> {
  /** Lucide icon name, kebab-case, e.g. "arrow-right", "user-round", "bar-chart-3". */
  name?: string;
  /** Square px size. 16 inline, 20 default, 24 nav, 32+ empty states. */
  size?: number;
  /** Overrides currentColor. */
  strokeColor?: string;
  /** Apply the wobble filter. Leave true — a crisp icon breaks the mockup illusion. */
  rough?: boolean;
  title?: string;
}
export declare function Icon(props: IconProps): React.ReactElement;

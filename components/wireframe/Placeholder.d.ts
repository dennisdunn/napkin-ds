import * as React from "react";
export interface PlaceholderProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "style"> {
  /** Says what belongs here — "Product photo", "Map", "Avatar". */
  label?: string;
  height?: number | string;
  width?: number | string;
  shape?: "rect" | "circle" | "blob";
  /** The crossed diagonals. Off for avatars where the label alone reads better. */
  cross?: boolean;
  style?: React.CSSProperties;
}
export declare function Placeholder(props: PlaceholderProps): React.ReactElement;

import * as React from "react";
export interface IconButtonProps extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "style"> {
  /** Lucide icon name. */
  icon?: string;
  /** Accessible label — required in practice, icons alone are ambiguous in a wireframe. */
  label?: string;
  size?: "sm" | "md" | "lg";
  bordered?: boolean;
  style?: React.CSSProperties;
}
export declare function IconButton(props: IconButtonProps): React.ReactElement;

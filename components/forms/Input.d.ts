import * as React from "react";
/**
 * @startingPoint section="Forms" subtitle="Drawn text field with focus ink" viewport="700x140"
 */
export interface InputProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "size" | "style"> {
  /** Lucide icon name rendered inside, left. */
  icon?: string;
  size?: "sm" | "md" | "lg";
  invalid?: boolean;
  style?: React.CSSProperties;
}
export declare function Input(props: InputProps): React.ReactElement;

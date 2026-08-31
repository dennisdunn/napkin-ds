import * as React from "react";
/**
 * @startingPoint section="Controls" subtitle="Hand-drawn button, four variants" viewport="700x150"
 */
export interface ButtonProps extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "style"> {
  /** primary = ink fill (one per view), secondary = default, ghost = tertiary, danger = red pen. */
  variant?: "primary" | "secondary" | "ghost" | "danger";
  size?: "sm" | "md" | "lg";
  /** Lucide icon name shown before the label. */
  icon?: string;
  /** Lucide icon name shown after the label. */
  iconAfter?: string;
  fullWidth?: boolean;
  /** Which wobble radius to draw. Alternate a/b between neighbouring buttons. */
  radius?: "a" | "b" | "pill";
  disabled?: boolean;
  style?: React.CSSProperties;
}
export declare function Button(props: ButtonProps): React.ReactElement;

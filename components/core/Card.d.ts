import * as React from "react";
/**
 * @startingPoint section="Containers" subtitle="Drawn panel with offset shadow" viewport="700x260"
 */
export interface CardProps extends Omit<React.HTMLAttributes<HTMLElement>, "title" | "style"> {
  title?: React.ReactNode;
  subtitle?: React.ReactNode;
  /** Right-aligned header slot — usually an IconButton or Badge. */
  actions?: React.ReactNode;
  footer?: React.ReactNode;
  radius?: "a" | "b" | "c";
  /** Degrees of rotation. Keep within ±1.5 — more reads as decoration. */
  tilt?: number;
  padding?: string;
  hoverable?: boolean;
  style?: React.CSSProperties;
}
export declare function Card(props: CardProps): React.ReactElement;

import * as React from "react";
export interface AnnotationProps extends Omit<React.HTMLAttributes<HTMLSpanElement>, "style"> {
  arrow?: "left" | "right" | "up" | "down" | "none";
  /** red = a note to the reviewer; ink = a label that is part of the sketch. */
  tone?: "red" | "ink";
  tilt?: number;
  style?: React.CSSProperties;
}
export declare function Annotation(props: AnnotationProps): React.ReactElement;

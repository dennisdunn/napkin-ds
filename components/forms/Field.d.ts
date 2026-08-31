import * as React from "react";
export interface FieldProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "style"> {
  label?: React.ReactNode;
  /** Muted helper line under the control. */
  hint?: React.ReactNode;
  /** Replaces the hint and turns it red-pen. */
  error?: React.ReactNode;
  required?: boolean;
  htmlFor?: string;
  style?: React.CSSProperties;
}
export declare function Field(props: FieldProps): React.ReactElement;

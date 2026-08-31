import * as React from "react";
export interface RadioProps extends Omit<React.HTMLAttributes<HTMLLabelElement>, "style" | "onChange"> {
  checked?: boolean;
  name?: string;
  value?: string;
  label?: React.ReactNode;
  disabled?: boolean;
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
  style?: React.CSSProperties;
}
export declare function Radio(props: RadioProps): React.ReactElement;

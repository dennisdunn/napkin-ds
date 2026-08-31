import * as React from "react";
export interface CheckboxProps extends Omit<React.HTMLAttributes<HTMLLabelElement>, "style" | "onChange"> {
  checked?: boolean;
  defaultChecked?: boolean;
  label?: React.ReactNode;
  hint?: React.ReactNode;
  disabled?: boolean;
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
  style?: React.CSSProperties;
}
export declare function Checkbox(props: CheckboxProps): React.ReactElement;

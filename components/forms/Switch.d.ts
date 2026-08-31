import * as React from "react";
export interface SwitchProps extends Omit<React.HTMLAttributes<HTMLLabelElement>, "style" | "onChange"> {
  checked?: boolean;
  defaultChecked?: boolean;
  label?: React.ReactNode;
  disabled?: boolean;
  onChange?: (next: boolean) => void;
  style?: React.CSSProperties;
}
export declare function Switch(props: SwitchProps): React.ReactElement;

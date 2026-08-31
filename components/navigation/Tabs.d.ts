import * as React from "react";
export interface TabItem { value: string; label: string; count?: number }
export interface TabsProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange" | "style"> {
  /** Strings, or {value,label,count}. */
  items?: Array<string | TabItem>;
  value?: string;
  defaultValue?: string;
  onChange?: (value: string) => void;
  style?: React.CSSProperties;
}
export declare function Tabs(props: TabsProps): React.ReactElement;

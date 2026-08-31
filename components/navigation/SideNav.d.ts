import * as React from "react";
export interface SideNavItem { value: string; label: string; icon?: string; count?: number }
/**
 * @startingPoint section="Navigation" subtitle="App sidebar with highlighted item" viewport="700x420"
 */
export interface SideNavProps extends Omit<React.HTMLAttributes<HTMLElement>, "onChange" | "style"> {
  items?: SideNavItem[];
  value?: string;
  onChange?: (value: string) => void;
  header?: React.ReactNode;
  footer?: React.ReactNode;
  width?: string | number;
  style?: React.CSSProperties;
}
export declare function SideNav(props: SideNavProps): React.ReactElement;

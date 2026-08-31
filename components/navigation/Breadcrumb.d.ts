import * as React from "react";
export interface CrumbItem { label: string; href?: string }
export interface BreadcrumbProps extends Omit<React.HTMLAttributes<HTMLElement>, "style"> {
  items?: Array<string | CrumbItem>;
  style?: React.CSSProperties;
}
export declare function Breadcrumb(props: BreadcrumbProps): React.ReactElement;

import * as React from "react";
export interface TextareaProps extends Omit<React.TextareaHTMLAttributes<HTMLTextAreaElement>, "style"> {
  rows?: number;
  invalid?: boolean;
  style?: React.CSSProperties;
}
export declare function Textarea(props: TextareaProps): React.ReactElement;

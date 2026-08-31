import * as React from "react";
/**
 * @startingPoint section="Overlays" subtitle="Sketched modal with scrim" viewport="700x400"
 */
export interface DialogProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "style"> {
  open?: boolean;
  title?: React.ReactNode;
  subtitle?: React.ReactNode;
  /** Right-aligned action row. */
  footer?: React.ReactNode;
  width?: number;
  onClose?: () => void;
  style?: React.CSSProperties;
}
export declare function Dialog(props: DialogProps): React.ReactElement | null;

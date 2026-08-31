import * as React from "react";
/**
 * @startingPoint section="Canvas" subtitle="Napkin sheet to draw a screen on" viewport="700x420"
 */
export interface NapkinSheetProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "style"> {
  /** Degrees. ±1 sells "tossed on the table"; 0 for screens meant to be read closely. */
  tilt?: number;
  padding?: string;
  /** Scalloped bottom edge. Turn off when sheets are stacked or full-bleed. */
  scalloped?: boolean;
  style?: React.CSSProperties;
}
export declare function NapkinSheet(props: NapkinSheetProps): React.ReactElement;

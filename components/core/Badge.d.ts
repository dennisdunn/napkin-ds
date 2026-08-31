import * as React from "react";
export interface BadgeProps extends Omit<React.HTMLAttributes<HTMLSpanElement>, "style"> {
  /**
   * neutral/info = plain data state; note = marked by the reviewer;
   * stop/caution/go are the traffic lights and mean exactly that —
   * blocked / needs attention / fine. `todo` and `done` are aliases of stop and go.
   */
  tone?: "neutral" | "note" | "info" | "stop" | "caution" | "go" | "todo" | "done";
  style?: React.CSSProperties;
}
export declare function Badge(props: BadgeProps): React.ReactElement;

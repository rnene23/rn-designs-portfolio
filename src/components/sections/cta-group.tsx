import * as React from "react";

import { cn } from "@/lib/utils";

type CTAGroupProps = React.ComponentProps<"div"> & {
  /** Horizontal alignment once the buttons sit in a row. Default start. */
  align?: "start" | "center" | "end";
  /**
   * mobile (default): stacked, full-width buttons below sm (640px), a
   * wrapping row from sm. row: always a wrapping row.
   */
  stack?: "mobile" | "row";
  /**
   * Accessible name. When given, the wrapper becomes role="group" so
   * screen readers announce the buttons as a set.
   */
  label?: string;
};

const alignClasses = {
  mobile: { start: "sm:justify-start", center: "sm:justify-center", end: "sm:justify-end" },
  row: { start: "justify-start", center: "justify-center", end: "justify-end" },
} as const;

/*
 * Layout for a primary and secondary call to action, e.g. Start a Project
 * (default Button) with Request My Résumé (outline Button). It only lays
 * out its children; each Button keeps its own behaviour. Server Component.
 */
function CTAGroup({
  align = "start",
  stack = "mobile",
  label,
  className,
  ...props
}: CTAGroupProps) {
  return (
    <div
      data-slot="cta-group"
      role={label ? "group" : undefined}
      aria-label={label}
      className={cn(
        "flex gap-3",
        stack === "mobile"
          ? "flex-col *:w-full sm:flex-row sm:flex-wrap sm:items-center sm:*:w-auto"
          : "flex-row flex-wrap items-center",
        alignClasses[stack][align],
        className,
      )}
      {...props}
    />
  );
}

export { CTAGroup, type CTAGroupProps };

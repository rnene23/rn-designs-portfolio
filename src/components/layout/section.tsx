import * as React from "react";

import { Container } from "@/components/layout/container";
import { cn } from "@/lib/utils";

type SectionProps = React.ComponentProps<"section"> & {
  /** Vertical spacing: default 64 / 80 / 120px, compact 40 / 48 / 64px. */
  spacing?: "default" | "compact" | "none";
  /**
   * Full-bleed: render children without the inner Container (for edge-to-edge
   * media). Children are then responsible for their own padding.
   */
  bleed?: boolean;
  /** Classes for the inner Container (ignored when bleed). */
  containerClassName?: string;
};

const spacingClasses = {
  default: "py-section",
  compact: "py-section-compact",
  none: "",
} as const;

/*
 * Section: a page band with responsive vertical spacing. Backgrounds set on
 * the Section span the full viewport width while content stays inside the
 * Container. Give it an accessible name (aria-labelledby pointing at its
 * heading) when it should be exposed as a region landmark.
 */
function Section({
  spacing = "default",
  bleed = false,
  className,
  containerClassName,
  children,
  ...props
}: SectionProps) {
  return (
    <section
      data-slot="section"
      className={cn(spacingClasses[spacing], className)}
      {...props}
    >
      {bleed ? (
        children
      ) : (
        <Container className={containerClassName}>{children}</Container>
      )}
    </section>
  );
}

export { Section, type SectionProps };

import * as React from "react";

import { cn } from "@/lib/utils";

type HeadingLevel = "h1" | "h2" | "h3";

type SectionHeadingProps = {
  title: React.ReactNode;
  /** id for the heading, so a Section can use aria-labelledby. */
  id?: string;
  /** Heading element; its typography follows the base styles. Default h2. */
  as?: HeadingLevel;
  /** Short label above the title (uppercase caption, accent text). */
  eyebrow?: React.ReactNode;
  description?: React.ReactNode;
  /**
   * stacked: description under the title.
   * split: title left, description right on desktop (mockup's "Design
   * progression" and process headings); stacked below lg.
   */
  layout?: "stacked" | "split";
  /** Extra content after the description, e.g. a CTAGroup. */
  children?: React.ReactNode;
  className?: string;
};

/*
 * Section heading: an optional eyebrow, the heading and a supporting
 * description, aligned to the layout grid. Server Component.
 */
function SectionHeading({
  title,
  id,
  as: Heading = "h2",
  eyebrow,
  description,
  layout = "stacked",
  children,
  className,
}: SectionHeadingProps) {
  const split = layout === "split";

  return (
    <div
      data-slot="section-heading"
      data-layout={layout}
      className={cn("layout-grid items-end gap-y-4", className)}
    >
      <div
        data-reveal=""
        className={cn(
          "col-span-full flex flex-col gap-3",
          split ? "lg:col-span-7" : "lg:col-span-8",
        )}
      >
        {eyebrow && (
          <p className="text-caption font-semibold tracking-wider text-accent-text uppercase">
            {eyebrow}
          </p>
        )}
        <Heading id={id}>{title}</Heading>
      </div>
      {description && (
        <p
          data-reveal=""
          className={cn(
            "col-span-full max-w-prose-width text-muted-foreground",
            split ? "md:col-span-6 lg:col-span-4 lg:col-start-9" : "md:col-span-6 lg:col-span-6",
          )}
        >
          {description}
        </p>
      )}
      {children && <div className="col-span-full">{children}</div>}
    </div>
  );
}

export { SectionHeading, type SectionHeadingProps };

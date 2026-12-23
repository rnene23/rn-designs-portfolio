import type { LucideIcon } from "lucide-react";
import type * as React from "react";

import { cn } from "@/lib/utils";

type ProcessCardProps = {
  /** Step number shown as "01". Visual only: the list conveys the order. */
  step?: number;
  /** Lucide icon component, rendered decoratively. */
  icon?: LucideIcon;
  title: string;
  description: string;
  /**
   * Element to render. Default "li": place ProcessCards inside an <ol> so
   * the sequence is announced (Discover → Deliver).
   */
  as?: "li" | "div";
  /** Heading element for the title. Default h3. */
  headingLevel?: "h3" | "h4";
  /** One-shot scroll reveal (data-reveal, ScrollReveal). */
  reveal?: boolean;
  style?: React.CSSProperties;
  className?: string;
};

/*
 * One step of the six-step process (Discover, Research, Plan, Design,
 * Develop, Deliver). Not interactive. Server Component.
 */
function ProcessCard({
  step,
  icon: Icon,
  title,
  description,
  as: Comp = "li",
  headingLevel: Heading = "h3",
  reveal = false,
  style,
  className,
}: ProcessCardProps) {
  return (
    <Comp
      data-slot="process-card"
      data-reveal={reveal ? "" : undefined}
      style={style}
      className={cn("flex flex-col gap-3", className)}
    >
      <div className="flex items-center gap-3">
        {Icon && (
          <Icon
            aria-hidden="true"
            className="size-8 text-accent-text"
            strokeWidth={1.5}
          />
        )}
        {step !== undefined && (
          <span
            aria-hidden="true"
            className="font-display text-caption font-semibold text-accent-text tabular-nums"
          >
            {String(step).padStart(2, "0")}
          </span>
        )}
      </div>
      <Heading className="text-h4">{title}</Heading>
      <p className="text-muted-foreground">{description}</p>
    </Comp>
  );
}

export { ProcessCard, type ProcessCardProps };

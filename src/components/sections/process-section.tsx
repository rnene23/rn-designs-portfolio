import * as React from "react";

import { ProcessCard } from "@/components/cards/process-card";
import { Section } from "@/components/layout/section";
import type { ProcessStep } from "@/content/process";

type ProcessSectionProps = {
  steps: readonly ProcessStep[];
  title: string;
  description?: React.ReactNode;
  headingId?: string;
  className?: string;
};

/*
 * Process (EP-03 Step 6.8), styled to the homepage wireframe: one surface
 * panel holding the heading and the six steps as an ordered list of
 * ProcessCard tiles, one column on mobile, two on tablet and three (two
 * rows) on desktop. Scroll-reveal motion is deferred to Step 8. Server
 * Component.
 */
function ProcessSection({
  steps,
  title,
  description,
  headingId = "process-title",
  className,
}: ProcessSectionProps) {
  return (
    <Section
      spacing="compact"
      aria-labelledby={headingId}
      className={className}
    >
      <div className="rounded-panel bg-surface p-6 shadow-tile md:p-10 lg:p-12"
      >
        <h2
          data-reveal=""
          id={headingId}
          className="text-h1 tracking-[-0.035em]"
        >
          {title}
        </h2>
        {description && (
          <p className="mt-4 max-w-prose-width text-muted-foreground">
            {description}
          </p>
        )}
                <ol
          role="list"
          className="mt-8 grid gap-3 md:mt-10 md:grid-cols-2 lg:grid-cols-3 lg:gap-4"
        >
          {steps.map((step, index) => (
            <ProcessCard
              key={step.id}
              step={index + 1}
              title={step.title}
              description={step.description}
              reveal
              className="tile-hover rounded-2xl bg-background p-5 md:p-6"
            />
          ))}
        </ol>
      </div>
    </Section>
  );
}

export { ProcessSection, type ProcessSectionProps };

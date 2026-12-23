import * as React from "react";

import { Section } from "@/components/layout/section";
import { CTAGroup } from "@/components/sections/cta-group";
import { Spotlight } from "@/features/motion/spotlight";

type FinalCTAProps = {
  title: string;
  description?: React.ReactNode;
  /** Start a Project first, Request My Résumé second (inverse tone). */
  actions: React.ReactNode;
  headingId?: string;
  className?: string;
};

/*
 * Closing call to action (EP-03 Step 6.9), styled to the homepage
 * wireframe: an inverse rounded band with the headline and supporting line
 * on the left and the two CTAs on the right from lg, stacked below. Pass
 * the CTAs with tone="inverse" so they read on the band. Motion: the band,
 * then the headline, line and CTAs rise in turn; with a mouse, a soft lime
 * glow follows the cursor across the band (Spotlight). Server Component.
 */
function FinalCTA({
  title,
  description,
  actions,
  headingId = "final-cta-title",
  className,
}: FinalCTAProps) {
  return (
    <Section
      spacing="compact"
      aria-labelledby={headingId}
      className={className}
    >
      <Spotlight
        data-reveal=""
        className="cta-spotlight relative isolate flex flex-col gap-8 overflow-hidden rounded-panel bg-inverse p-6 text-inverse-foreground shadow-tile md:p-10 lg:flex-row lg:items-end lg:justify-between lg:p-14"
      >
        <div className="flex flex-col gap-4">
          <h2
            data-reveal=""
            id={headingId}
            className="max-w-[12ch] text-[length:clamp(2.5rem,1.5rem+4vw,5rem)] leading-[0.95] tracking-[-0.04em]"
          >
            {title}
          </h2>
          {description && (
            <p data-reveal="" className="max-w-prose-width text-inverse-muted">
              {description}
            </p>
          )}
        </div>
        <CTAGroup data-reveal="" align="end" label="Get in touch" className="lg:shrink-0">
          {actions}
        </CTAGroup>
      </Spotlight>
    </Section>
  );
}

export { FinalCTA, type FinalCTAProps };

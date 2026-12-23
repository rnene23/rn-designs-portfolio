import { LayersIcon, UserRoundIcon } from "lucide-react";
import Image, { type StaticImageData } from "next/image";
import * as React from "react";

import { Container } from "@/components/layout/container";
import { CTAGroup } from "@/components/sections/cta-group";
import type { HeroContent } from "@/content/home";
import { HeroTilt } from "@/features/motion/hero-tilt";
import { ParticleField } from "@/features/motion/particle-field";
import { cn } from "@/lib/utils";

type HeroPortrait = {
  src: string | StaticImageData;
  /** Describe the person and pose, e.g. "Randy Nene, arms folded". */
  alt: string;
};

type HeroSectionProps = HeroContent & {
  /**
   * Approved portrait. Omit it to show a labelled placeholder; never
   * substitute a generated or unlicensed likeness.
   */
  portrait?: HeroPortrait;
  /** Calls to action: Start a Project first, Request My Résumé second. */
  actions?: React.ReactNode;
  /** id for the h1; the section is labelled by it. */
  headingId?: string;
  className?: string;
};

const tile = "rounded-tile shadow-tile";

/** Load-entrance stagger (globals.css §6, [data-enter]). */
const enter = (index: number) =>
  ({
    "data-enter": "",
    style: { "--enter-index": index } as React.CSSProperties,
  }) as const;

/*
 * Personal portrait hero (EP-03, RN-001), rebuilt to the owner's homepage
 * wireframe: copy on the left (eyebrow, headline, summary, CTAs) and a
 * bento "tile cluster" on the right with the portrait, tagline, roles and
 * experience. Server Component.
 *
 * The cluster is a 3 × 3 grid sized with container query units, so tiles
 * and their text scale together at every width. From lg it is tilted in
 * 3D (perspective + rotateX/rotateZ) when the visitor allows motion;
 * otherwise, and below lg, it lies flat. The tilt is decoration only: the
 * tiles keep reading order, real text and a labelled portrait. Purely
 * decorative tiles (RN badge, UI sketch, layers icon) are aria-hidden.
 *
 * Motion (motion allowed only): copy rises in with a stagger and the lime
 * full stop pops in last; tiles follow. On lg+ with a mouse, HeroTilt adds a
 * few degrees of pointer parallax and hovered tiles lift towards the
 * viewer. Behind it all, ParticleField: dots that avoid the cursor in a
 * wave. Reduced motion: everything is static and visible immediately.
 */
function HeroSection({
  eyebrow,
  headline,
  summary,
  roles,
  developing,
  tagline,
  experience,
  portrait,
  actions,
  headingId = "hero-title",
  className,
}: HeroSectionProps) {
  const endsWithStop = headline.endsWith(".");
  const headlineText = endsWithStop ? headline.slice(0, -1) : headline;
  // The full stop pops in as an inline-block, which would allow a line
  // break before it; keep it glued to the last word.
  const splitAt = headlineText.lastIndexOf(" ") + 1;
  const leadText = headlineText.slice(0, splitAt);
  const lastWord = headlineText.slice(splitAt);

  return (
    <section
      data-slot="hero"
      aria-labelledby={headingId}
      className={cn("relative isolate overflow-hidden", className)}
    >
      {/* Decorative cursor-reactive dot field behind the hero (mouse only). */}
      <ParticleField />
      <Container className="layout-grid items-center gap-y-12 pt-12 pb-section-compact md:pt-16 lg:pt-20">
        <div className="@container col-span-4 flex flex-col items-start gap-6 md:col-span-6 lg:col-span-6 xl:col-span-5">
          <p
            {...enter(0)}
            className="rounded-full bg-surface px-3 py-1.5 text-caption font-medium shadow-tile"
          >
            {eyebrow}
          </p>
          <h1
            {...enter(1)}
            id={headingId}
            className="font-display text-[length:clamp(2.5rem,0.5rem+13cqi,5.5rem)] leading-[0.92] font-bold tracking-[-0.04em] text-balance"
          >
            {leadText}
            <span className="whitespace-nowrap">
              {lastWord}
              {endsWithStop && (
                <span data-enter="pop" className="text-accent-text">
                  .
                </span>
              )}
            </span>
          </h1>
          <p {...enter(2)} className="max-w-[46ch] text-muted-foreground">
            {summary}
          </p>
          {actions && (
            <div {...enter(3)}>
              <CTAGroup className="pt-2">{actions}</CTAGroup>
            </div>
          )}
        </div>

        <HeroTilt className="@container col-span-4 mx-auto w-full max-w-[36rem] md:col-span-8 lg:col-span-6 lg:max-w-none lg:perspective-[2200px] xl:col-span-7">
          <div className="hero-cluster grid grid-cols-3 gap-[3cqi] [grid-auto-rows:calc((100cqi-6cqi)/3)]">
            <div
              {...enter(4)}
              className={cn(
                tile,
                "relative row-span-2 overflow-hidden bg-secondary",
              )}
            >
              {portrait ? (
                <Image
                  src={portrait.src}
                  alt={portrait.alt}
                  fill
                  preload
                  fetchPriority="high"
                  sizes="(width >= 64rem) 22vw, (width >= 48rem) 12rem, 33vw"
                  className="object-cover object-top"
                />
              ) : (
                <div
                  role="img"
                  aria-label="Portrait placeholder: an approved photo of Randy Nene will be added"
                  className="flex h-full flex-col items-center justify-center gap-2 p-3 text-center text-muted-foreground"
                >
                  <UserRoundIcon
                    aria-hidden="true"
                    className="size-[8cqi]"
                    strokeWidth={1.25}
                  />
                  <span className="text-[length:clamp(0.6875rem,2.2cqi,0.875rem)]">
                    Portrait placeholder
                  </span>
                </div>
              )}
            </div>

            <p
              {...enter(5)}
              className={cn(
                tile,
                "flex items-end bg-primary p-[3.5cqi] font-display text-[length:clamp(0.8125rem,3.6cqi,1.75rem)] leading-[1.05] font-bold text-primary-foreground",
              )}
            >
              {tagline}
            </p>

            <span
              {...enter(6)}
              aria-hidden="true"
              className="flex aspect-square items-center justify-center self-center rounded-full bg-inverse font-display text-[length:9cqi] font-bold tracking-[-0.04em] text-primary shadow-tile"
            >
              RN
            </span>

            <div
              {...enter(7)}
              className={cn(
                tile,
                "col-span-2 flex flex-col justify-between bg-surface p-[3.5cqi]",
              )}
            >
              <p className="text-[length:clamp(0.625rem,1.7cqi,0.8125rem)] font-semibold tracking-wider text-accent-text uppercase">
                What I do
              </p>
              <p className="font-display text-[length:clamp(0.875rem,3.8cqi,2rem)] leading-[1.1] font-bold">
                {roles.join(" · ")} ·{" "}
                <span className="text-muted-foreground">{developing}</span>
              </p>
            </div>

            <p
              {...enter(8)}
              className={cn(
                tile,
                "flex flex-col justify-end bg-surface p-[3.5cqi] text-[length:clamp(0.6875rem,2.1cqi,0.9375rem)] text-muted-foreground",
              )}
            >
              <span className="font-display text-[length:12cqi] leading-[0.85] font-bold text-foreground">
                {experience.value}
              </span>
              {experience.label}
            </p>

            <div
              {...enter(9)}
              aria-hidden="true"
              className={cn(
                tile,
                "flex flex-col justify-end gap-[1.5cqi] bg-inverse p-[3.5cqi]",
              )}
            >
              <span className="h-[1.4cqi] w-4/5 rounded-full bg-inverse-muted/40" />
              <span className="h-[1.4cqi] w-3/5 rounded-full bg-inverse-muted/40" />
              <span className="h-[4.5cqi] w-2/3 rounded-full bg-primary" />
            </div>

            <div
              {...enter(10)}
              aria-hidden="true"
              className={cn(
                tile,
                "flex items-center justify-center bg-muted text-foreground",
              )}
            >
              <LayersIcon className="size-[11cqi]" strokeWidth={1.1} />
            </div>
          </div>
        </HeroTilt>
      </Container>
    </section>
  );
}

export { HeroSection, type HeroPortrait, type HeroSectionProps };

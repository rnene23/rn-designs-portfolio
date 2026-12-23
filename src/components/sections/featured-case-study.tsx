"use client";

import { ArrowLeftIcon, ArrowRightIcon, ArrowUpRightIcon } from "lucide-react";
import { AnimatePresence, MotionConfig, motion, type PanInfo } from "motion/react";
import Image from "next/image";
import Link from "next/link";
import * as React from "react";

import { Section } from "@/components/layout/section";
import { Button } from "@/components/ui/button";
import { getCaseStudyHref } from "@/content/projects";
import { cn } from "@/lib/utils";
import type { Project } from "@/types/project";

type FeaturedCaseStudyProps = {
  /** Projects to feature, in order. */
  projects: readonly Project[];
  title?: string;
  headingId?: string;
  className?: string;
};

const pad = (n: number) => String(n).padStart(2, "0");

/** Swipe distance (px) or speed (px/s) that changes the slide. */
const SWIPE_DISTANCE = 60;
const SWIPE_VELOCITY = 400;
const ease = [0.16, 1, 0.3, 1] as const;

/** Visual: slides in from the side of travel with a slight zoom. */
const visualVariants = {
  enter: (dir: number) => ({ x: `${dir * 35}%`, opacity: 0, scale: 1.08 }),
  center: { x: "0%", opacity: 1, scale: 1 },
  exit: (dir: number) => ({ x: `${dir * -35}%`, opacity: 0, scale: 0.94 }),
};

/** Details: a short cross-slide so the text never feels slow. */
const textVariants = {
  enter: (dir: number) => ({ x: dir * 24, opacity: 0 }),
  center: { x: 0, opacity: 1 },
  exit: (dir: number) => ({ x: dir * -24, opacity: 0 }),
};

/*
 * Featured case study (EP-03 Step 6.6), styled to the homepage wireframe:
 * a large inverse visual tile (the project image, or its initial as a
 * placeholder) beside a surface tile with the details and previous / next
 * buttons that switch the featured project (React state, wrapping).
 *
 * Accessibility (WAI-ARIA APG carousel pattern, basic form): the section
 * is the labelled carousel region; the visible project is a group labelled
 * "n of total"; the buttons name their action and point at it with
 * aria-controls; a polite live region announces the new project after a
 * button press or swipe only. No autoplay. Unavailable case studies say
 * "Case study coming soon" instead of showing a disabled button.
 *
 * Motion (MOTION-SPEC "Carousel", Motion library): slides move in the
 * direction of travel; the visual can also be swiped or dragged sideways
 * (touch-action pan-y keeps vertical page scrolling native; the buttons
 * remain the keyboard and assistive-technology route). No animation on load
 * (initial={false}). MotionConfig reducedMotion="user" makes changes
 * instant for visitors who prefer reduced motion; swiping still works.
 */
function FeaturedCaseStudy({
  projects,
  title = "Case studies",
  headingId = "featured-case-study-title",
  className,
}: FeaturedCaseStudyProps) {
  const [index, setIndex] = React.useState(0);
  const [announcement, setAnnouncement] = React.useState("");
  /** Direction of the last change: 1 next, -1 previous. */
  const [direction, setDirection] = React.useState(1);
  const slideId = React.useId();
  const total = projects.length;
  if (total === 0) return null;

  const project = projects[index];
  const href = getCaseStudyHref(project);

  const go = (step: number) => {
    const next = (index + step + total) % total;
    setIndex(next);
    setDirection(step > 0 ? 1 : -1);
    setAnnouncement(`Case study ${next + 1} of ${total}: ${projects[next].title}`);
  };

  const onDragEnd = (_: unknown, info: PanInfo) => {
    if (info.offset.x < -SWIPE_DISTANCE || info.velocity.x < -SWIPE_VELOCITY) go(1);
    else if (info.offset.x > SWIPE_DISTANCE || info.velocity.x > SWIPE_VELOCITY) go(-1);
  };

  return (
    <MotionConfig reducedMotion="user" transition={{ duration: 0.6, ease }}>
      <Section
        spacing="compact"
        aria-labelledby={headingId}
        aria-roledescription="carousel"
        className={className}
      >
        <h2 data-reveal="" id={headingId} className="text-h1 tracking-[-0.035em]">
          {title}
        </h2>
        <div
          id={slideId}
          role="group"
          aria-roledescription="slide"
          aria-label={`${index + 1} of ${total}`}
          data-reveal=""
          className="layout-grid mt-8 gap-y-gutter md:mt-10"
        >
          <motion.div
            drag={total > 1 ? "x" : false}
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={0.18}
            dragSnapToOrigin
            onDragEnd={onDragEnd}
            style={{ touchAction: "pan-y" }}
            className={cn(
              "relative col-span-4 aspect-4/3 overflow-hidden rounded-tile bg-inverse text-primary shadow-tile md:col-span-8 lg:col-span-7 lg:aspect-auto lg:min-h-96",
              total > 1 && "cursor-grab active:cursor-grabbing",
            )}
          >
            <AnimatePresence initial={false} custom={direction}>
              <motion.div
                key={project.id}
                custom={direction}
                variants={visualVariants}
                initial="enter"
                animate="center"
                exit="exit"
                className="pointer-events-none absolute inset-0 flex items-center justify-center select-none"
              >
                {project.image ? (
                  <Image
                    src={project.image.src}
                    alt={project.image.alt}
                    fill
                    draggable={false}
                    sizes="(width >= 64rem) 55vw, 100vw"
                    className="object-cover"
                  />
                ) : (
                  <span
                    aria-hidden="true"
                    className="font-display text-[length:clamp(6rem,4rem+14vw,14rem)] leading-none font-bold tracking-[-0.06em]"
                  >
                    {project.title.charAt(0)}
                  </span>
                )}
              </motion.div>
            </AnimatePresence>
            {project.status === "concept" && (
              <span className="absolute top-5 left-5 rounded-full bg-inverse-foreground px-2.5 py-1 text-[0.6875rem] leading-none font-bold tracking-wider text-inverse uppercase md:top-6 md:left-6">
                Concept
              </span>
            )}
            {total > 1 && (
              <span
                aria-hidden="true"
                className="absolute right-5 bottom-5 text-[0.6875rem] font-semibold tracking-wider text-inverse-muted uppercase md:right-6 md:bottom-6"
              >
                Swipe or drag
              </span>
            )}
          </motion.div>

          <div className="col-span-4 flex flex-col justify-between gap-8 overflow-hidden rounded-tile bg-surface p-6 shadow-tile md:col-span-8 md:p-8 lg:col-span-5 lg:p-10">
            <AnimatePresence initial={false} custom={direction} mode="wait">
              <motion.div
                key={project.id}
                custom={direction}
                variants={textVariants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.28, ease }}
                className="flex flex-col gap-3"
              >
                <p className="text-caption font-semibold tracking-wider text-accent-text uppercase">
                  Featured case study{" "}
                  <span aria-hidden="true">
                    · {pad(index + 1)} / {pad(total)}
                  </span>
                </p>
                <h3 className="text-h2 tracking-[-0.03em]">{project.title}</h3>
                <p className="text-caption text-muted-foreground">{project.category}</p>
                <p className="max-w-prose-width text-muted-foreground">{project.summary}</p>
                {href ? (
                  <Button asChild className="mt-2 self-start rounded-full px-6">
                    <Link href={href}>
                      View Case Study
                      <ArrowUpRightIcon aria-hidden="true" />
                    </Link>
                  </Button>
                ) : (
                  <p className="text-caption font-semibold">Case study coming soon</p>
                )}
              </motion.div>
            </AnimatePresence>

            {total > 1 && (
              <div className="flex gap-3">
                <Button
                  variant="outline"
                  size="icon"
                  className="group/prev rounded-full"
                  aria-label="Previous case study"
                  aria-controls={slideId}
                  onClick={() => go(-1)}
                >
                  <ArrowLeftIcon
                    aria-hidden="true"
                    className="transition-transform duration-(--duration-fast) group-hover/prev:-translate-x-0.5"
                  />
                </Button>
                <Button
                  size="icon"
                  className="group/next rounded-full"
                  aria-label="Next case study"
                  aria-controls={slideId}
                  onClick={() => go(1)}
                >
                  <ArrowRightIcon
                    aria-hidden="true"
                    className="transition-transform duration-(--duration-fast) group-hover/next:translate-x-0.5"
                  />
                </Button>
              </div>
            )}
          </div>
        </div>
        <p aria-live="polite" aria-atomic="true" className="sr-only">
          {announcement}
        </p>
      </Section>
    </MotionConfig>
  );
}

export { FeaturedCaseStudy, type FeaturedCaseStudyProps };

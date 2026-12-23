"use client";

import { GripVerticalIcon } from "lucide-react";
import Image from "next/image";
import * as React from "react";

import { ProgressionArt } from "@/components/sections/progression-art";
import { cn } from "@/lib/utils";
import type { ProgressionStage } from "@/types/progression";

type Positions = readonly [number, number];

type ProgressionCompareProps = {
  stages: readonly [ProgressionStage, ProgressionStage, ProgressionStage];
  /** Initial divider positions in percent, ascending (default 33 / 67). */
  dividers: Positions;
  /** Shared artefact aspect ratio (width / height). */
  aspectRatio: number;
  /**
   * Concept labelling (required for concept projects): shown as a
   * "Concept" chip on the visuals, read in full by screen readers.
   */
  conceptNote?: string;
};

/* Visible concept label, top centre of the viewport (clear of every stage's content). */
function ConceptChip() {
  return (
    <span
      aria-hidden="true"
      className="absolute top-4 left-1/2 z-20 -translate-x-1/2 rounded-full border border-border bg-background/90 px-3 py-1 text-caption font-semibold shadow-tile backdrop-blur-sm"
    >
      Concept
    </span>
  );
}

/*
 * Wrapper that holds any user-flow animation inside it until it scrolls into
 * view (data-flow-state idle → play). Server HTML has no attribute, so
 * without JavaScript the animation simply runs (or is static with reduced
 * motion).
 */
function FlowInView({ children, className, style }: { children: React.ReactNode; className?: string; style?: React.CSSProperties }) {
  const ref = React.useRef<HTMLDivElement>(null);
  React.useEffect(() => {
    const el = ref.current;
    if (!el || el.getBoundingClientRect().top < window.innerHeight) return;
    el.dataset.flowState = "idle";
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        el.dataset.flowState = "play";
        observer.disconnect();
      },
      { threshold: 0.5 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);
  return (
    <div ref={ref} className={className} style={style}>
      {children}
    </div>
  );
}

/*
 * One stage's visual, filling its (positioned) parent: the artefact image,
 * with a dark-theme variant when supplied, or the drawn stage art. Images
 * are top-anchored covers, matching the art's xMidYMin slice, so all
 * layers stay registered at any viewport size. alt="" in the composite
 * (decorative there); the stacked list passes the real alternative.
 */
function StageVisual({ stage, decorative, sizes }: { stage: ProgressionStage; decorative: boolean; sizes: string }) {
  if (stage.image) {
    const img = (image: NonNullable<ProgressionStage["image"]>, className: string) => (
      <Image
        src={image.src}
        alt={decorative ? "" : image.alt}
        fill
        draggable={false}
        sizes={sizes}
        className={cn("object-cover object-top", className)}
      />
    );
    return stage.imageDark ? (
      <>
        {img(stage.image, "dark:hidden")}
        {img(stage.imageDark, "hidden dark:block")}
      </>
    ) : (
      img(stage.image, "")
    );
  }
  if (stage.id === "high-fidelity") return null;
  return <ProgressionArt stage={stage.id} />;
}

/** Smallest visible share of a stage while dragging (percent). */
const MIN_GAP = 8;
const KEY_STEP = 2;
const PAGE_STEP = 10;
const clamp = (v: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, v));
const pad = (n: number) => String(n).padStart(2, "0");

/*
 * Design progression comparison (RN-016). One registered viewport: the
 * three stages are layered at the same size and clipped (never resized) by
 * two independent dividers, so the page visibly evolves from information
 * architecture to low fidelity to the finished design.
 *
 * Controls
 *   Dividers  role="slider", labelled by the stages they separate.
 *             Pointer/touch: drag the handle (pointer capture, released on
 *             up, cancel or lost capture). Keyboard: ← → 2%, PageUp/Down
 *             10%, Home/End to the limit. They cannot cross and keep each
 *             stage at least 8% wide. Only the handles block touch
 *             scrolling (touch-action: none); the rest of the viewport
 *             scrolls the page normally.
 * Motion: when the viewport first scrolls into view, the user flow plays
 * full width, then the dividers sweep in from the right, revealing the
 * stages in order. Keyboard changes glide; dragging follows the pointer
 * directly. Reduced motion (motion-reduce, and the intro is skipped):
 * instant.
 * Nothing sits under the viewport (owner, 23 Dec 2026: no hint, reset or
 * stage descriptions). Below md the stages are stacked as previews, each
 * with its name chip (spec: narrow screen alternative). The viewport is
 * decorative; a visually hidden list gives screen readers each stage's
 * name, description and image alternative.
 */
export function ProgressionCompare({ stages, dividers, aspectRatio, conceptNote }: ProgressionCompareProps) {
  const viewportRef = React.useRef<HTMLDivElement>(null);
  const [pos, setPos] = React.useState<Positions>(dividers);
  const [dragging, setDragging] = React.useState<0 | 1 | null>(null);
  const [introDone, setIntroDone] = React.useState(true);
  /** Holds the user-flow animation until the viewport is on screen. */
  const [flowState, setFlowState] = React.useState<"idle" | "play">("play");

  // Intro sweep: only when motion is allowed and the viewport is still
  // below the screen, so nothing visible jumps.
  React.useEffect(() => {
    const el = viewportRef.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (el.getBoundingClientRect().top < window.innerHeight) return;
    // Intro: the user flow plays across the full viewport, then the
    // dividers sweep in to reveal the wireframe and the final design.
    setIntroDone(false);
    setFlowState("idle");
    setPos([100, 100]);
    let timer = 0;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        setFlowState("play");
        timer = window.setTimeout(() => {
          setPos(dividers);
          setIntroDone(true);
        }, 2400);
      },
      { threshold: 0.45 },
    );
    observer.observe(el);
    return () => {
      observer.disconnect();
      window.clearTimeout(timer);
    };
  }, [dividers]);

  const move = (index: 0 | 1, value: number) => {
    setPos((p) =>
      index === 0
        ? [clamp(value, 0, p[1] - MIN_GAP), p[1]]
        : [p[0], clamp(value, p[0] + MIN_GAP, 100)],
    );
  };

  const fromPointer = (clientX: number) => {
    const rect = viewportRef.current?.getBoundingClientRect();
    if (!rect || rect.width === 0) return 0;
    return ((clientX - rect.left) / rect.width) * 100;
  };

  const onKeyDown = (index: 0 | 1) => (event: React.KeyboardEvent) => {
    const current = pos[index];
    const keys: Record<string, number> = {
      ArrowLeft: current - KEY_STEP,
      ArrowDown: current - KEY_STEP,
      ArrowRight: current + KEY_STEP,
      ArrowUp: current + KEY_STEP,
      PageDown: current - PAGE_STEP,
      PageUp: current + PAGE_STEP,
      Home: 0,
      End: 100,
    };
    if (!(event.key in keys)) return;
    event.preventDefault();
    move(index, keys[event.key]);
  };

  const bounds = [0, pos[0], pos[1], 100];
  const glide = dragging === null;
  const names = stages.map((s) => s.label);

  return (
    <>
      {/* md and up: the comparison viewport. */}
      <div className="mt-10 hidden md:block">
        <div
          ref={viewportRef}
          data-reveal=""
          data-flow-state={flowState}
          className="relative max-h-[44rem] w-full overflow-hidden rounded-tile bg-muted shadow-tile select-none"
          style={{ aspectRatio }}
        >
          {stages.map((stage, i) => (
            <div
              key={stage.id}
              aria-hidden="true"
              className={cn(
                "absolute inset-0",
                glide &&
                  "transition-[clip-path] duration-(--duration-cinematic) ease-emphasized motion-reduce:transition-none",
                !introDone && "duration-0",
              )}
              style={{ clipPath: `inset(0 ${100 - bounds[i + 1]}% 0 ${bounds[i]}%)` }}
            >
              <StageVisual
                stage={stage}
                decorative
                sizes="(width >= 90rem) 1312px, 100vw"
              />
              {/* Stage name chip, centred in the visible band. */}
              <span
                className={cn(
                  "absolute bottom-4 -translate-x-1/2 rounded-full bg-inverse px-3 py-1.5 text-[0.6875rem] font-semibold tracking-wider whitespace-nowrap text-inverse-foreground uppercase shadow-tile",
                  "transition-[left,opacity] duration-(--duration-medium) ease-emphasized motion-reduce:transition-none",
                  bounds[i + 1] - bounds[i] < 16 && "opacity-0",
                )}
                style={{ left: `${(bounds[i] + bounds[i + 1]) / 2}%` }}
              >
                {pad(i + 1)} {stage.label}
              </span>
            </div>
          ))}

          {conceptNote && <ConceptChip />}
          {([0, 1] as const).map((index) => {
            // Hidden only during the intro; a divider at an edge stays visible
            // and grabbable.
            const hidden = !introDone;
            return (
              <div
                key={index}
                role="slider"
                tabIndex={hidden ? -1 : 0}
                aria-hidden={hidden || undefined}
                aria-label={`Divider between ${names[index]} and ${names[index + 1]}`}
                aria-valuemin={index === 0 ? 0 : Math.round(pos[0] + MIN_GAP)}
                aria-valuemax={index === 0 ? Math.round(pos[1] - MIN_GAP) : 100}
                aria-valuenow={Math.round(pos[index])}
                aria-valuetext={`${Math.round(pos[index])}%`}
                onKeyDown={onKeyDown(index)}
                onPointerDown={(event) => {
                  event.preventDefault();
                  event.currentTarget.setPointerCapture(event.pointerId);
                  setDragging(index);
                }}
                onPointerMove={(event) => {
                  if (dragging === index) move(index, fromPointer(event.clientX));
                }}
                onPointerUp={() => setDragging(null)}
                onPointerCancel={() => setDragging(null)}
                onLostPointerCapture={() => setDragging(null)}
                className={cn(
                  "group/handle absolute inset-y-0 z-10 flex w-11 -translate-x-1/2 cursor-ew-resize touch-none items-center justify-center outline-none",
                  glide &&
                    "transition-[left,opacity] duration-(--duration-cinematic) ease-emphasized motion-reduce:transition-none",
                  hidden && "pointer-events-none opacity-0",
                )}
                style={{ left: `${pos[index]}%` }}
              >
                <span aria-hidden="true" className="absolute inset-y-0 left-1/2 w-0.5 -translate-x-1/2 bg-primary shadow-[0_0_0_1px_rgb(0_0_0/0.15)]" />
                <span
                  aria-hidden="true"
                  className={cn(
                    "relative flex size-11 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-tile",
                    "transition-[scale,box-shadow] duration-(--duration-fast) group-hover/handle:scale-110",
                    "group-focus-visible/handle:outline-2 group-focus-visible/handle:outline-offset-2 group-focus-visible/handle:outline-focus",
                    dragging === index && "scale-110",
                  )}
                >
                  <GripVerticalIcon className="size-5" strokeWidth={2} />
                </span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Below md: each stage as its own preview, named by a chip. */}
      <ol role="list" aria-hidden="true" className="mt-8 grid grid-cols-1 gap-6 md:hidden">
        {stages.map((stage, i) => (
          <li key={stage.id} data-reveal="">
            <FlowInView
              className="relative overflow-hidden rounded-tile bg-muted shadow-tile"
              style={{ aspectRatio }}
            >
              <StageVisual stage={stage} decorative sizes="100vw" />
              <span className="absolute bottom-3 left-1/2 -translate-x-1/2 rounded-full bg-inverse px-3 py-1.5 text-[0.6875rem] font-semibold tracking-wider whitespace-nowrap text-inverse-foreground uppercase shadow-tile">
                {conceptNote && i === 0 && "Concept · "}
                {pad(i + 1)} {stage.label}
              </span>
            </FlowInView>
          </li>
        ))}
      </ol>

      {/* The stages for screen readers (the visuals above are decorative). */}
      {conceptNote && <p className="sr-only">{conceptNote}</p>}
      <ol role="list" className="sr-only">
        {stages.map((stage) => (
          <li key={stage.id}>
            {stage.label}: {stage.description}
            {stage.image && ` Image: ${stage.image.alt}`}
          </li>
        ))}
      </ol>
    </>
  );
}

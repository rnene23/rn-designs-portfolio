"use client";

import { PlusIcon } from "lucide-react";
import * as React from "react";

import { cn } from "@/lib/utils";

type ServicesBentoItem = {
  id: string;
  title: string;
  description: string;
  services: readonly { name: string; developing?: boolean }[];
};

type ServicesBentoProps = {
  /** Serialisable service data (no icon components: this is a client island). */
  items: readonly ServicesBentoItem[];
  className?: string;
};

const pad = (n: number) => String(n).padStart(2, "0");

/*
 * Tile colours by position: surface, lime, inverse (the hero's bento
 * palette). primary-foreground is near-black in both themes, so it is the
 * ink on lime.
 */
const TONES = [
  {
    tile: "bg-surface text-foreground",
    muted: "text-muted-foreground",
    chip: "bg-inverse text-primary",
    pill: "bg-background text-foreground",
    ring: "focus-visible:outline-foreground",
  },
  {
    tile: "bg-primary text-primary-foreground",
    muted: "text-primary-foreground/80",
    chip: "bg-primary-foreground text-primary",
    pill: "bg-primary-foreground text-primary",
    ring: "focus-visible:outline-primary-foreground",
  },
  {
    tile: "bg-inverse text-inverse-foreground",
    muted: "text-inverse-muted",
    chip: "bg-primary text-primary-foreground",
    pill: "bg-white/10 text-inverse-foreground",
    ring: "focus-visible:outline-primary",
  },
] as const;

/*
 * Creative services as an expanding bento (owner's pick, Option A, 23 Dec
 * 2026). Three tiles in the hero's palette; one is open at a time.
 *
 * xl+ (1280px): a row of tiles. Pointing at a tile (mouse), focusing or clicking its
 * title opens it: it widens (flex-grow) and lifts, its plus turns into a
 * cross, an illustration pops in, then the description fades in and the
 * service pills rise one after another. Below xl: stacked tiles; the open
 * one expands downwards (grid rows 0fr → 1fr); tapping a title opens it.
 *
 * Accessibility: each title is a real button (aria-expanded,
 * aria-controls) whose hit area covers the whole tile; a closed tile's
 * details are aria-hidden (they hold nothing focusable). Reduced motion:
 * nothing moves, the open tile simply changes. Server HTML has the first
 * tile open, so the content is complete without JavaScript.
 */
function ServicesBento({ items, className }: ServicesBentoProps) {
  const [active, setActive] = React.useState(0);
  const baseId = React.useId();

  if (items.length === 0) return null;

  return (
    <div className={cn("flex flex-col gap-4 xl:h-[30rem] xl:flex-row", className)}>
      {items.map((item, index) => {
        const open = index === active;
        const tone = TONES[index % TONES.length];
        const detailId = `${baseId}-${item.id}`;
        return (
          <div
            key={item.id}
            data-reveal=""
            data-state={open ? "open" : "closed"}
            onPointerEnter={(event) => {
              if (event.pointerType === "mouse") setActive(index);
            }}
            className={cn(
              "group/tile relative isolate min-w-0 overflow-hidden rounded-tile shadow-tile",
              "xl:flex-[1_1_0] xl:data-[state=open]:flex-[2.3_1_0]",
              // Lift with transform: `translate` belongs to ScrollReveal.
              "motion-safe:xl:data-[state=open]:[transform:translateY(-0.375rem)]",
              "motion-safe:transition-[flex-grow,transform] motion-safe:duration-[650ms] motion-safe:ease-emphasized",
              tone.tile,
            )}
          >
            <div className="flex h-full flex-col justify-between gap-6 p-6 md:p-7">
              <div aria-hidden="true" className="flex items-center justify-between gap-4">
                <span className={cn("font-heading text-caption font-bold", tone.muted)}>
                  {pad(index + 1)}
                </span>
                <span
                  className={cn(
                    "grid size-11 shrink-0 place-items-center rounded-full",
                    "group-data-[state=open]/tile:rotate-45 motion-safe:transition-transform motion-safe:duration-500 motion-safe:ease-[cubic-bezier(.34,1.56,.64,1)]",
                    tone.chip,
                  )}
                >
                  <PlusIcon className="size-5" />
                </span>
              </div>

              {open && <ServiceArt kind={index % TONES.length} />}

              <div className="flex flex-col gap-4">
                <h3 className="m-0 font-heading text-h3 leading-[1.1] font-bold tracking-[-0.02em] xl:max-w-[18rem]">
                  <button
                    type="button"
                    aria-expanded={open}
                    aria-controls={detailId}
                    onClick={() => setActive(index)}
                    onFocus={() => setActive(index)}
                    className={cn(
                      "cursor-pointer rounded-sm text-left outline-offset-4 focus-visible:outline-2",
                      // The whole tile is the hit area.
                      "after:absolute after:inset-0 after:rounded-tile after:content-['']",
                      tone.ring,
                    )}
                  >
                    {item.title}
                  </button>
                </h3>
                <div
                  id={detailId}
                  aria-hidden={!open}
                  className={cn(
                    "grid grid-rows-[0fr] group-data-[state=open]/tile:grid-rows-[1fr] xl:grid-rows-[1fr]",
                    "motion-safe:transition-[grid-template-rows] motion-safe:duration-500 motion-safe:ease-emphasized",
                  )}
                >
                  <div className="min-h-0 overflow-hidden">
                    <div
                      className={cn(
                        // Fixed width at xl so text never reflows while the tile widens.
                        "flex flex-col gap-4 xl:w-[30rem]",
                        "xl:opacity-0 xl:group-data-[state=open]/tile:opacity-100",
                        "motion-safe:xl:transition-opacity motion-safe:xl:duration-[400ms] motion-safe:xl:group-data-[state=open]/tile:delay-150",
                      )}
                    >
                      <p className={cn("m-0 max-w-prose-width", tone.muted)}>{item.description}</p>
                      {/* Keyed by state so the pills' entrance replays on every open. */}
                      <ul
                        key={open ? "open" : "closed"}
                        role="list"
                        aria-label={`${item.title} services`}
                        className="flex flex-wrap gap-2"
                      >
                        {item.services.map((service, serviceIndex) => (
                          <li
                            key={service.name}
                            data-slide={open ? "up" : undefined}
                            style={{ animationDelay: `${220 + serviceIndex * 90}ms` }}
                            className={cn("rounded-full px-4 py-2.5 text-caption font-semibold", tone.pill)}
                          >
                            {service.name}
                            {service.developing && (
                              <span className="font-normal opacity-80"> (developing)</span>
                            )}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

/*
 * Decorative illustration for the open tile, top right from xl (hidden on
 * narrower screens): an interface wireframe, brand marks, a code window. It
 * mounts on open, so .service-art's pop-in plays each time (motion allowed).
 */
function ServiceArt({ kind }: { kind: number }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 220 150"
      className="service-art pointer-events-none absolute top-24 right-7 hidden w-[13.75rem] xl:block"
    >
      {kind === 0 && (
        <>
          <rect width="220" height="150" rx="18" className="fill-muted" />
          <rect x="16" y="16" width="56" height="118" rx="10" className="fill-secondary" />
          <rect x="84" y="16" width="120" height="34" rx="10" className="fill-border" />
          <rect x="84" y="60" width="56" height="74" rx="10" className="fill-secondary" />
          <rect x="148" y="60" width="56" height="74" rx="10" className="fill-primary" />
          <path d="M168 92l18 8-8 3-3 8z" className="fill-primary-foreground" />
        </>
      )}
      {kind === 1 && (
        <>
          <circle cx="58" cy="75" r="48" className="fill-primary-foreground" />
          <rect x="102" y="27" width="96" height="96" rx="24" className="fill-white" />
          <text
            x="150"
            y="88"
            textAnchor="middle"
            className="fill-primary-foreground font-heading text-[40px] font-extrabold"
          >
            Aa
          </text>
        </>
      )}
      {kind === 2 && (
        <>
          <rect width="220" height="150" rx="18" className="fill-white/10" />
          <circle cx="22" cy="20" r="5" className="fill-white/30" />
          <circle cx="38" cy="20" r="5" className="fill-white/30" />
          <rect x="18" y="46" width="90" height="10" rx="5" className="fill-primary" />
          <rect x="34" y="68" width="130" height="10" rx="5" className="fill-white/40" />
          <rect x="34" y="90" width="100" height="10" rx="5" className="fill-white/40" />
          <rect x="18" y="112" width="60" height="10" rx="5" className="fill-primary" />
        </>
      )}
    </svg>
  );
}

export { ServicesBento, type ServicesBentoItem, type ServicesBentoProps };

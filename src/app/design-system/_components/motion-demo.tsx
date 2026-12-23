"use client";

import * as React from "react";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

import { CssVarValue } from "./live-tokens";

// Literal class names so Tailwind generates them.
const durations = [
  { token: "--duration-instant", className: "duration-(--duration-instant)", use: "Instant feedback" },
  { token: "--duration-fast", className: "duration-(--duration-fast)", use: "Hover, colour, theme" },
  { token: "--duration-regular", className: "duration-(--duration-regular)", use: "Sheet, switch thumb" },
  { token: "--duration-medium", className: "duration-(--duration-medium)", use: "Card image hover" },
  { token: "--duration-slow", className: "duration-(--duration-slow)", use: "Reserved: entrances" },
  { token: "--duration-cinematic", className: "duration-(--duration-cinematic)", use: "Reserved: hero timeline" },
] as const;

/*
 * Plays each duration token with the emphasized easing. With reduced motion
 * the global rule collapses transitions, so the bars jump to their end state.
 */
export function MotionDemo() {
  const [playing, setPlaying] = React.useState(false);

  return (
    <div className="flex flex-col gap-5">
      <div className="flex flex-wrap items-center gap-4">
        <Button
          type="button"
          variant="outline"
          aria-pressed={playing}
          onClick={() => setPlaying((value) => !value)}
        >
          {playing ? "Reset transition" : "Play transition"}
        </Button>
        <p className="text-caption text-muted-foreground">
          Easing <code className="text-foreground">ease-emphasized</code>:{" "}
          <CssVarValue name="--motion-ease-emphasized" />
        </p>
      </div>
      <ul className="flex flex-col gap-4" data-testid="motion-demo">
        {durations.map((duration) => (
          <li key={duration.token} className="grid gap-1 sm:grid-cols-[14rem_1fr] sm:items-center sm:gap-4">
            <span className="text-caption">
              <code className="font-semibold">{duration.token}</code>{" "}
              <CssVarValue name={duration.token} />
              <span className="block text-muted-foreground">{duration.use}</span>
            </span>
            <span className="h-3 overflow-hidden rounded-sm bg-muted" aria-hidden="true">
              <span
                data-playing={playing}
                className={cn(
                  "block h-full origin-left scale-x-[0.08] rounded-sm bg-foreground transition-transform ease-emphasized data-[playing=true]:scale-x-100",
                  duration.className,
                )}
              />
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

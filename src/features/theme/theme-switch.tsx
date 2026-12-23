"use client";

import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";
import { useSyncExternalStore } from "react";

import { cn } from "@/lib/utils";

const noopSubscribe = () => () => {};

/** false during server render and hydration, true afterwards. */
function useHydrated() {
  return useSyncExternalStore(
    noopSubscribe,
    () => true,
    () => false,
  );
}

/**
 * Light/dark theme switch (RN-017).
 *
 * A native <button> with role="switch": Tab to focus, Enter or Space to
 * toggle; the screen-reader name is "Dark theme" and aria-checked reports
 * whether it is on. The thumb position and icon colours come from the
 * `.dark` class via CSS, so they are correct on first paint, before
 * hydration. Only aria-checked depends on JavaScript, and it is rendered
 * after hydration to avoid a server/client mismatch.
 *
 * Choosing a theme stores an explicit override; until then the OS
 * preference applies.
 */
export function ThemeSwitch({ className }: { className?: string }) {
  const { resolvedTheme, setTheme } = useTheme();
  const hydrated = useHydrated();
  const isDark = hydrated && resolvedTheme === "dark";

  return (
    <button
      type="button"
      role="switch"
      aria-checked={isDark}
      aria-label="Dark theme"
      onClick={() => setTheme(isDark ? "light" : "dark")}
      className={cn(
        "relative inline-flex shrink-0 items-center gap-1 rounded-full border border-input p-[3px]",
        "cursor-pointer transition-colors duration-(--duration-fast) hover:border-foreground",
        className,
      )}
    >
      {/* Thumb: sits behind the active icon; slides 28px (24px slot + 4px gap). */}
      <span
        aria-hidden="true"
        className={cn(
          "absolute top-[3px] left-[3px] size-6 rounded-full bg-foreground",
          "transition-transform duration-(--duration-regular) ease-emphasized dark:translate-x-7",
          "forced-colors:bg-[Highlight]",
        )}
      />
      <span
        aria-hidden="true"
        className="relative flex size-6 items-center justify-center"
      >
        <Sun
          className={cn(
            "size-4 text-background dark:text-muted-foreground",
            "forced-colors:text-[HighlightText] dark:forced-colors:text-[CanvasText]",
          )}
          strokeWidth={2}
        />
      </span>
      <span
        aria-hidden="true"
        className="relative flex size-6 items-center justify-center"
      >
        <Moon
          className={cn(
            "size-4 text-muted-foreground dark:text-background",
            "forced-colors:text-[CanvasText] dark:forced-colors:text-[HighlightText]",
          )}
          strokeWidth={2}
        />
      </span>
    </button>
  );
}

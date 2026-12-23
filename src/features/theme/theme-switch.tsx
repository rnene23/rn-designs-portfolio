"use client";

import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";
import { useSyncExternalStore } from "react";
import { flushSync } from "react-dom";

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
 *
 * Transition (MOTION-SPEC "Theme"): where the View Transitions API exists
 * and motion is allowed, the new theme spreads out as a circle from the
 * switch. Otherwise the theme changes instantly. Focus stays on the switch.
 */
function changeTheme(
  button: HTMLElement,
  next: "light" | "dark",
  apply: () => void,
) {
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduce || typeof document.startViewTransition !== "function") {
    apply();
    return;
  }
  const rect = button.getBoundingClientRect();
  const x = rect.left + rect.width / 2;
  const y = rect.top + rect.height / 2;
  const radius = Math.hypot(
    Math.max(x, innerWidth - x),
    Math.max(y, innerHeight - y),
  );
  const root = document.documentElement;
  const transition = document.startViewTransition(() => {
    flushSync(apply);
    // next-themes applies the class in an effect; set it here as well so
    // the new snapshot is guaranteed to show the new theme (idempotent).
    root.classList.toggle("dark", next === "dark");
    root.style.colorScheme = next;
  });
  transition.ready
    .then(() => {
      root.animate(
        {
          clipPath: [
            `circle(0px at ${x}px ${y}px)`,
            `circle(${radius}px at ${x}px ${y}px)`,
          ],
        },
        {
          duration: 650,
          easing: "cubic-bezier(0.16, 1, 0.3, 1)",
          pseudoElement: "::view-transition-new(root)",
        },
      );
    })
    .catch(() => {});
}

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
      onClick={(event) => {
        const next = isDark ? "light" : "dark";
        changeTheme(event.currentTarget, next, () => setTheme(next));
      }}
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

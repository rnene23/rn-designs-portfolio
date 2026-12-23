"use client";

import { useTheme } from "next-themes";
import { useSyncExternalStore } from "react";

import { Button } from "@/components/ui/button";

const noopSubscribe = () => () => {};

/** Development aid: shows next-themes state and offers a reset to system. */
export function ThemeStatus() {
  const { theme, resolvedTheme, systemTheme, setTheme } = useTheme();
  const hydrated = useSyncExternalStore(
    noopSubscribe,
    () => true,
    () => false,
  );

  return (
    <div className="flex flex-wrap items-center gap-4 text-caption">
      <output data-testid="theme-status" aria-live="polite">
        {hydrated
          ? `setting: ${theme} · resolved: ${resolvedTheme} · system: ${systemTheme}`
          : "setting: (loading)"}
      </output>
      <Button type="button" variant="outline" size="sm" onClick={() => setTheme("system")}>
        Reset to system
      </Button>
    </div>
  );
}

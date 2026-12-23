/*
 * Shared class strings for RN Designs primitives (docs/DESIGN-SYSTEM.md,
 * "Components"). Colours come only from semantic tokens. Keyboard focus is
 * the global :focus-visible outline in src/app/globals.css, so components
 * must not add `outline-none` or replacement focus rings.
 */

/**
 * Text-entry and select-trigger surface: Input, Textarea, SelectTrigger.
 * States: hover/focus darken the boundary to foreground; aria-invalid uses
 * the destructive boundary (pair with a visible error message); disabled
 * uses the disabled tokens (exempt from contrast minimums, never the only
 * indicator).
 */
export const fieldClasses = [
  "w-full min-w-0 rounded-md border border-input bg-transparent text-body text-foreground",
  "transition-colors duration-(--duration-fast)",
  "placeholder:text-muted-foreground",
  "hover:border-foreground focus-visible:border-foreground",
  "aria-invalid:border-destructive aria-invalid:hover:border-destructive aria-invalid:focus-visible:border-destructive",
  "disabled:cursor-not-allowed disabled:border-border disabled:bg-disabled disabled:text-disabled-foreground disabled:placeholder:text-disabled-foreground",
].join(" ");

/** Modal backdrop shared by Dialog and Sheet: dims the page, no blur. */
export const overlayClasses = [
  "fixed inset-0 isolate z-50 bg-overlay",
  "duration-(--duration-fast) data-open:animate-in data-open:fade-in-0 data-closed:animate-out data-closed:fade-out-0",
].join(" ");

"use client";

import { useSyncExternalStore } from "react";

const QUERY =
  "(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)";

function subscribe(onChange: () => void) {
  const query = window.matchMedia(QUERY);
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
}

/**
 * true when pointer-driven effects are appropriate: a mouse or trackpad
 * (hover-capable, fine pointer) and no reduced-motion preference. Always
 * false during server render and hydration, so markup matches.
 */
export function useFinePointerMotion() {
  return useSyncExternalStore(
    subscribe,
    () => window.matchMedia(QUERY).matches,
    () => false,
  );
}

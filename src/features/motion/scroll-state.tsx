"use client";

import { useEffect } from "react";

/** Scrolled distance after which the page counts as "scrolled". */
const SCROLLED_AFTER = 24;

/*
 * Publishes the scroll state on <html> for CSS (globals.css §6):
 *   data-scrolled   set once the page has scrolled past 24px
 * The floating header uses it to gain elevation; it always stays visible.
 * One passive scroll listener, throttled to animation frames; renders
 * nothing.
 */
export function ScrollState() {
  useEffect(() => {
    const root = document.documentElement;
    let frame = 0;
    const update = () => {
      frame = 0;
      root.toggleAttribute("data-scrolled", window.scrollY > SCROLLED_AFTER);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (frame) cancelAnimationFrame(frame);
      root.removeAttribute("data-scrolled");
    };
  }, []);

  return null;
}

"use client";

import * as React from "react";

import { useFinePointerMotion } from "@/features/motion/use-fine-pointer-motion";

/*
 * Cursor spotlight: a div that tracks the mouse and sets --spot-x/--spot-y
 * (pointer position) and --spot-o (1 while hovered) for a CSS glow, such
 * as .cta-spotlight::before. Mouse/trackpad with motion allowed only; the
 * glow is decorative, so nothing depends on it.
 */
export function Spotlight(props: React.ComponentProps<"div">) {
  const ref = React.useRef<HTMLDivElement>(null);
  const enabled = useFinePointerMotion();

  React.useEffect(() => {
    const el = ref.current;
    if (!el || !enabled) return;
    let frame = 0;
    const onMove = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const rect = el.getBoundingClientRect();
        el.style.setProperty("--spot-x", `${event.clientX - rect.left}px`);
        el.style.setProperty("--spot-y", `${event.clientY - rect.top}px`);
        el.style.setProperty("--spot-o", "1");
      });
    };
    const onLeave = () => {
      cancelAnimationFrame(frame);
      el.style.setProperty("--spot-o", "0");
    };
    el.addEventListener("pointermove", onMove);
    el.addEventListener("pointerleave", onLeave);
    return () => {
      cancelAnimationFrame(frame);
      el.removeEventListener("pointermove", onMove);
      el.removeEventListener("pointerleave", onLeave);
      el.style.removeProperty("--spot-o");
    };
  }, [enabled]);

  return <div ref={ref} {...props} />;
}

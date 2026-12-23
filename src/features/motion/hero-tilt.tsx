"use client";

import gsap from "gsap";
import * as React from "react";

import { useFinePointerMotion } from "@/features/motion/use-fine-pointer-motion";

type HeroTiltProps = React.ComponentProps<"div">;

/*
 * Pointer parallax for the hero tile cluster (MOTION-SPEC: "subtle pointer
 * parallax", GSAP). Eases --tilt-x / --tilt-y (-1…1) on this wrapper towards
 * the pointer position with gsap.quickTo, so the motion trails the pointer
 * smoothly instead of jumping; .hero-cluster (globals.css §6, lg+) turns
 * the variables into a few degrees of extra tilt. Eases back to rest on
 * leave. Only for mouse or trackpad users who allow motion. Decoration only.
 */
export function HeroTilt({ children, ...props }: HeroTiltProps) {
  const enabled = useFinePointerMotion();
  const ref = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    const el = ref.current;
    if (!enabled || !el) return;
    const tilt = { x: 0, y: 0 };
    const write = () => {
      el.style.setProperty("--tilt-x", tilt.x.toFixed(3));
      el.style.setProperty("--tilt-y", tilt.y.toFixed(3));
    };
    const xTo = gsap.quickTo(tilt, "x", { duration: 0.9, ease: "power3.out", onUpdate: write });
    const yTo = gsap.quickTo(tilt, "y", { duration: 0.9, ease: "power3.out", onUpdate: write });

    const onMove = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      const rect = el.getBoundingClientRect();
      xTo(((event.clientX - rect.left) / rect.width) * 2 - 1);
      yTo(((event.clientY - rect.top) / rect.height) * 2 - 1);
    };
    const onLeave = () => {
      xTo(0);
      yTo(0);
    };

    el.addEventListener("pointermove", onMove);
    el.addEventListener("pointerleave", onLeave);
    return () => {
      el.removeEventListener("pointermove", onMove);
      el.removeEventListener("pointerleave", onLeave);
      gsap.killTweensOf(tilt);
      el.style.removeProperty("--tilt-x");
      el.style.removeProperty("--tilt-y");
    };
  }, [enabled]);

  return (
    <div ref={ref} {...props}>
      {children}
    </div>
  );
}

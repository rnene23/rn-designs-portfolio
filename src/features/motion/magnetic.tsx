"use client";

import gsap from "gsap";
import * as React from "react";

import { useFinePointerMotion } from "@/features/motion/use-fine-pointer-motion";
import { cn } from "@/lib/utils";

type MagneticProps = {
  children: React.ReactNode;
  /** Largest pull in px. Default 10. */
  strength?: number;
  className?: string;
};

/*
 * Magnetic pointer treatment for primary CTAs (MOTION-SPEC: "subtle
 * magnetic pointer treatment on suitable devices only", GSAP). While a
 * mouse is over the wrapper its child is drawn towards the pointer
 * (gsap.quickTo, eased), then springs back with a small elastic overshoot.
 * Off for touch, keyboard-only use and reduced motion (useFinePointerMotion);
 * focus and clicks are unaffected because only the transform changes.
 * Tweens are killed and the transform cleared on unmount or when disabled.
 */
export function Magnetic({ children, strength = 10, className }: MagneticProps) {
  const enabled = useFinePointerMotion();
  const ref = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    const el = ref.current;
    if (!enabled || !el) return;
    const xTo = gsap.quickTo(el, "x", { duration: 0.35, ease: "power3.out" });
    const yTo = gsap.quickTo(el, "y", { duration: 0.35, ease: "power3.out" });

    const onMove = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      const rect = el.getBoundingClientRect();
      xTo(((event.clientX - rect.left) / rect.width - 0.5) * 2 * strength);
      yTo(((event.clientY - rect.top) / rect.height - 0.5) * 2 * strength);
    };
    const onLeave = () => {
      gsap.to(el, { x: 0, y: 0, duration: 0.9, ease: "elastic.out(1, 0.4)", overwrite: true });
    };

    el.addEventListener("pointermove", onMove);
    el.addEventListener("pointerleave", onLeave);
    return () => {
      el.removeEventListener("pointermove", onMove);
      el.removeEventListener("pointerleave", onLeave);
      gsap.killTweensOf(el);
      gsap.set(el, { clearProps: "transform" });
    };
  }, [enabled, strength]);

  return (
    <div ref={ref} data-slot="magnetic" className={cn("*:w-full sm:*:w-auto", className)}>
      {children}
    </div>
  );
}

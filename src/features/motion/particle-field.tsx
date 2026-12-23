"use client";

import * as React from "react";

import { cn } from "@/lib/utils";

/* Tuning */
const SPACING = 30; // px between dots (26 below md)
const RADIUS = 150; // cursor influence radius, px
const PUSH = 1.6; // avoidance strength
const SPRING = 0.055; // pull back to rest
const DAMPING = 0.86; // < 1: overshoot gives the wave its wobble
const RIPPLE_SPEED = 0.9; // px per ms
const RIPPLE_LIFE = 900; // ms
const RIPPLE_GAP = 110; // ms between ripples while moving fast
const RIPPLE_MIN_SPEED = 0.9; // px per ms of cursor travel to emit a ripple
const MAX_RIPPLES = 6;

type Ripple = { x: number; y: number; t: number };

/*
 * Particle avoidance wave (homepage hero). A grid of dots on a canvas that
 * slide away from the mouse cursor and spring back with a little overshoot;
 * fast movements also send expanding ripples through the grid. Displaced
 * dots grow and turn lime.
 *
 * Safeguards: decorative (aria-hidden, pointer-events: none; the cursor is
 * tracked on window, so content above stays fully interactive). Mouse or
 * trackpad only and motion allowed; otherwise (touch, reduced motion) a
 * static dot grid is drawn once. Animates only while dots are moving,
 * pauses off screen and in hidden tabs. Colours come from the theme tokens
 * (--muted-foreground, --accent-text) and update when the theme changes.
 * Device pixel ratio capped at 2. Everything is removed on unmount.
 */
export function ParticleField({ className }: { className?: string }) {
  const ref = React.useRef<HTMLCanvasElement>(null);

  React.useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const motionQuery = window.matchMedia(
      "(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)",
    );
    let interactive = motionQuery.matches;

    let width = 0;
    let height = 0;
    let dpr = 1;
    // Per dot: rest x, rest y, x, y, vx, vy
    let dots = new Float32Array(0);
    let count = 0;
    const colors = { dot: "#8a8a8a", accent: "#caff02" };

    const pointer = { x: -9999, y: -9999, inside: false, lastX: 0, lastY: 0, lastT: 0 };
    const ripples: Ripple[] = [];
    let lastRipple = 0;
    let frame = 0;
    let inView = true;

    const readColors = () => {
      const cs = getComputedStyle(canvas);
      colors.dot = cs.getPropertyValue("--muted-foreground").trim() || colors.dot;
      colors.accent = cs.getPropertyValue("--accent-text").trim() || colors.accent;
    };

    const layout = () => {
      const rect = canvas.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const gap = width < 768 ? SPACING - 4 : SPACING;
      const cols = Math.ceil(width / gap) + 1;
      const rows = Math.ceil(height / gap) + 1;
      count = cols * rows;
      dots = new Float32Array(count * 6);
      let i = 0;
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          // Offset alternate rows for a softer, hex-like texture.
          const x = c * gap + (r % 2 ? gap / 2 : 0);
          const y = r * gap;
          dots.set([x, y, x, y, 0, 0], i);
          i += 6;
        }
      }
    };

    const draw = () => {
      ctx.clearRect(0, 0, width, height);
      ctx.fillStyle = colors.dot;
      ctx.globalAlpha = 0.28;
      ctx.beginPath();
      const lit: number[] = [];
      for (let i = 0; i < count * 6; i += 6) {
        const x = dots[i + 2];
        const y = dots[i + 3];
        const disp = Math.abs(x - dots[i]) + Math.abs(y - dots[i + 1]);
        if (disp > 1.5) {
          lit.push(i, disp);
          continue;
        }
        ctx.moveTo(x + 1.3, y);
        ctx.arc(x, y, 1.3, 0, Math.PI * 2);
      }
      ctx.fill();
      // Displaced dots: larger, lime, brighter with displacement.
      ctx.fillStyle = colors.accent;
      for (let k = 0; k < lit.length; k += 2) {
        const i = lit[k];
        const disp = lit[k + 1];
        const t = Math.min(disp / 26, 1);
        ctx.globalAlpha = 0.35 + t * 0.6;
        ctx.beginPath();
        ctx.arc(dots[i + 2], dots[i + 3], 1.3 + t * 1.9, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
    };

    const step = (now: number) => {
      frame = 0;
      const rect = canvas.getBoundingClientRect();
      const px = pointer.x - rect.left;
      const py = pointer.y - rect.top;
      for (let r = ripples.length - 1; r >= 0; r--) {
        if (now - ripples[r].t > RIPPLE_LIFE) ripples.splice(r, 1);
      }
      // Settling: fastest dot speed and largest offset from rest.
      let maxSpeed = 0;
      let maxOffset = 0;
      for (let i = 0; i < count * 6; i += 6) {
        let x = dots[i + 2];
        let y = dots[i + 3];
        let vx = dots[i + 4];
        let vy = dots[i + 5];
        // Spring back to rest.
        vx += (dots[i] - x) * SPRING;
        vy += (dots[i + 1] - y) * SPRING;
        // Avoid the cursor.
        if (pointer.inside) {
          const dx = x - px;
          const dy = y - py;
          const d2 = dx * dx + dy * dy;
          if (d2 < RADIUS * RADIUS && d2 > 0.01) {
            const d = Math.sqrt(d2);
            const f = (1 - d / RADIUS) ** 2 * PUSH;
            vx += (dx / d) * f;
            vy += (dy / d) * f;
          }
        }
        // Ripples: a thin ring pushing outwards, fading with age.
        for (const ripple of ripples) {
          const age = now - ripple.t;
          const ring = age * RIPPLE_SPEED;
          const dx = x - (ripple.x - rect.left);
          const dy = y - (ripple.y - rect.top);
          const d = Math.sqrt(dx * dx + dy * dy) || 1;
          const off = Math.abs(d - ring);
          if (off < 28) {
            const f = (1 - off / 28) * (1 - age / RIPPLE_LIFE) * 0.9;
            vx += (dx / d) * f;
            vy += (dy / d) * f;
          }
        }
        vx *= DAMPING;
        vy *= DAMPING;
        x += vx;
        y += vy;
        dots[i + 2] = x;
        dots[i + 3] = y;
        dots[i + 4] = vx;
        dots[i + 5] = vy;
        maxSpeed = Math.max(maxSpeed, Math.abs(vx) + Math.abs(vy));
        maxOffset = Math.max(maxOffset, Math.abs(x - dots[i]) + Math.abs(y - dots[i + 1]));
      }
      // Settled: dots have stopped (resting around a still cursor, or back
      // home). Snap home exactly when the cursor has gone, then stop the loop.
      const settled = ripples.length === 0 && maxSpeed < 0.03 && (pointer.inside || maxOffset < 0.4);
      if (settled && !pointer.inside) {
        for (let i = 0; i < count * 6; i += 6) {
          dots[i + 2] = dots[i];
          dots[i + 3] = dots[i + 1];
          dots[i + 4] = 0;
          dots[i + 5] = 0;
        }
      }
      draw();
      if (!settled && inView && !document.hidden) frame = requestAnimationFrame(step);
    };

    const wake = () => {
      if (!frame && interactive && inView && !document.hidden) frame = requestAnimationFrame(step);
    };

    const onMove = (event: PointerEvent) => {
      if (event.pointerType !== "mouse" || !interactive) return;
      const rect = canvas.getBoundingClientRect();
      const inside =
        event.clientX >= rect.left && event.clientX <= rect.right && event.clientY >= rect.top && event.clientY <= rect.bottom;
      const now = performance.now();
      if (inside && pointer.inside) {
        const dt = Math.max(now - pointer.lastT, 1);
        const speed = Math.hypot(event.clientX - pointer.lastX, event.clientY - pointer.lastY) / dt;
        if (speed > RIPPLE_MIN_SPEED && now - lastRipple > RIPPLE_GAP && ripples.length < MAX_RIPPLES) {
          ripples.push({ x: event.clientX, y: event.clientY, t: now });
          lastRipple = now;
        }
      }
      const wasInside = pointer.inside;
      pointer.inside = inside;
      pointer.x = event.clientX;
      pointer.y = event.clientY;
      pointer.lastX = event.clientX;
      pointer.lastY = event.clientY;
      pointer.lastT = now;
      // Wake while inside, and once on the way out so the dots return home.
      if (inside || wasInside) wake();
    };
    const onLeave = () => {
      pointer.inside = false;
      wake();
    };

    const refresh = () => {
      layout();
      draw();
    };

    readColors();
    refresh();

    const resize = new ResizeObserver(refresh);
    resize.observe(canvas);
    const theme = new MutationObserver(() => {
      readColors();
      draw();
    });
    theme.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
    const visibility = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting;
      if (inView) wake();
    });
    visibility.observe(canvas);
    const onQuery = () => {
      interactive = motionQuery.matches;
      if (!interactive) {
        pointer.inside = false;
        refresh();
      }
    };
    motionQuery.addEventListener("change", onQuery);
    window.addEventListener("pointermove", onMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);

    return () => {
      cancelAnimationFrame(frame);
      resize.disconnect();
      theme.disconnect();
      visibility.disconnect();
      motionQuery.removeEventListener("change", onQuery);
      window.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return (
    <canvas
      ref={ref}
      aria-hidden="true"
      className={cn(
        "pointer-events-none absolute inset-0 -z-10 size-full",
        // Fade the field towards the edges so it never competes with content.
        "[mask-image:radial-gradient(ellipse_at_60%_45%,black_35%,transparent_80%)]",
        className,
      )}
    />
  );
}

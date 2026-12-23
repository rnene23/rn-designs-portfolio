"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useEffect } from "react";

gsap.registerPlugin(ScrollTrigger);

/*
 * One-shot scroll reveals for every [data-reveal] element on the page
 * (MOTION-SPEC: scroll entrances, sequential process reveal; GSAP
 * ScrollTrigger). Render once per page; renders nothing.
 *
 * Each element rises 32px and fades in once, as soon as its top enters the
 * viewport; elements entering together are revealed one after another in
 * reading order (ScrollTrigger.batch, 0.08s stagger). Revealed elements get
 * data-revealed (CSS keys follow-on effects, such as the progression
 * dividers, off it) and never fade out again.
 *
 * Content never depends on it: server HTML is fully visible, only elements
 * still below the viewport when this runs are hidden, and html gets
 * data-reveal-ready only while it is active. Runs only when the visitor
 * allows motion (gsap.matchMedia); everything is reverted on unmount or when
 * the preference changes. The rise uses the CSS `translate` property via
 * --reveal-y, so it composes with tiles' own transforms (fan-out, tilt).
 */
export function ScrollReveal() {
  useEffect(() => {
    const root = document.documentElement;
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const all = gsap.utils.toArray<HTMLElement>("[data-reveal]");
      const below = all.filter((el) => el.getBoundingClientRect().top > window.innerHeight * 0.92);
      for (const el of all) if (!below.includes(el)) el.setAttribute("data-revealed", "");
      root.setAttribute("data-reveal-ready", "");
      if (below.length === 0) return;

      gsap.set(below, { opacity: 0, "--reveal-y": "32px" });
      ScrollTrigger.batch(below, {
        // "top 92%", capped just below the maximum scroll: an element near
        // the page end (the footer) would otherwise have a start the page
        // can never reach, and stay hidden.
        start: (self) => {
          const el = self.trigger as Element;
          const top = el.getBoundingClientRect().top + window.scrollY - window.innerHeight * 0.92;
          return Math.min(top, ScrollTrigger.maxScroll(window) - 2);
        },
        once: true,
        interval: 0.05,
        onEnter: (batch) => {
          for (const el of batch) el.setAttribute("data-revealed", "");
          gsap.to(batch, {
            opacity: 1,
            "--reveal-y": "0px",
            duration: 0.7,
            ease: "expo.out",
            stagger: 0.08,
            overwrite: true,
          });
        },
      });
      return () => {
        for (const el of all) el.removeAttribute("data-revealed");
        root.removeAttribute("data-reveal-ready");
      };
    });
    return () => mm.revert();
  }, []);

  return null;
}

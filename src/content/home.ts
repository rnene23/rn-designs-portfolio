/*
 * Homepage copy (EP-03, RN-001). Headline and tagline are approved (PRD
 * v0.2 §1); "seven years of UX/UI experience" is the owner-approved career
 * claim (HANDOFF-CHECKLIST). The summary and role labels restate PRD §1
 * facts in first person and await owner review. Frontend is worded as a
 * developing skill, as the PRD requires.
 *
 * Layout follows the owner's homepage wireframe (docs/design-reference/,
 * Dec 2026): a short summary beside the headline, with the roles, tagline
 * and experience shown as tiles in the hero cluster.
 */

export type HeroContent = {
  /** Small label above the headline. */
  eyebrow: string;
  /** Page h1. A trailing full stop is shown in the accent colour. */
  headline: string;
  summary: string;
  /** Role labels, joined with " · " in the "What I do" tile. */
  roles: readonly string[];
  /** Capability in progress, shown after the roles. */
  developing: string;
  tagline: string;
  experience: { value: string; label: string };
};

export const heroContent: HeroContent = {
  eyebrow: "Randy Nene · UX/UI, Product and Graphic Designer",
  headline: "Designing digital experiences that work.",
  summary:
    "I create user-centred digital products that balance usability, function and considered visual design, and I'm expanding into frontend development.",
  roles: ["UX/UI", "Product", "Graphic"],
  developing: "Frontend, in progress",
  tagline: "Design with purpose, built for impact.",
  experience: { value: "7", label: "years of UX/UI" },
};

/** Closing call to action (Step 6.9). Headline and line supplied by the owner. */
export const finalCtaContent = {
  title: "Have a project in mind?",
  description: "Let's create something meaningful together.",
} as const;

/*
 * Owner's portrait (supplied 23 Dec 2026 as docs/design-reference/
 * my-photo.png). The web copy in public/images/portrait/ is git-ignored:
 * portraits are never committed to this public repository (AGENTS.md), so
 * a fresh clone or a deployment needs the file supplied separately.
 */
export const heroPortrait = {
  src: "/images/portrait/randy-nene.webp",
  alt: "Randy Nene, arms folded, in a black sweater",
} as const;

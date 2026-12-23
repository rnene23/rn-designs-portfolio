import type { DesignProgression } from "@/types/progression";

/*
 * Homepage design progression (RN-016): the Recova dashboard concept.
 *
 * The high-fidelity stage is the owner's dashboard mockup (light and dark),
 * with the avatar photo replaced by an initial. The two earlier stages are
 * drawn in code on the same grid (progression-art.tsx) so all three stay
 * registered. The images in /public/images/progression/recova/ are
 * git-ignored until the owner approves publishing them; until then a clean
 * checkout shows the drawn stages and an empty high-fidelity frame.
 */
const alt =
  "Recova dashboard: collection KPIs, an overdue breakdown chart, monthly collection performance, review summary, a feedback queue and a table of customers being chased.";

export const homeProgression: DesignProgression = {
  title: "Design progression",
  description:
    "How one screen evolves: organising the content and priorities, testing the layout in low fidelity, then refining the final high-fidelity design. Drag the dividers to compare.",
  project: { title: "Recova, a payments and reviews dashboard", slug: "recova", status: "concept" },
  aspectRatio: 2592 / 1674,
  dividers: [33, 67],
  stages: [
    {
      id: "information-architecture",
      label: "Information Architecture",
      description: "Content blocks, grouping and priority (P1–P3) before any visual layout.",
    },
    {
      id: "low-fidelity",
      label: "Low-Fidelity Wireframe",
      description: "The same structure as a greyscale wireframe: layout, hierarchy and density.",
    },
    {
      id: "high-fidelity",
      label: "High-Fidelity Design",
      description: "The finished interface, in light and dark themes, ready for development.",
      image: { src: "/images/progression/recova/high-fidelity-light.webp", alt },
      imageDark: { src: "/images/progression/recova/high-fidelity-dark.webp", alt },
    },
  ],
};

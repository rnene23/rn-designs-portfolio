import { CodeXmlIcon, LayersIcon, PenToolIcon, type LucideIcon } from "lucide-react";

/*
 * Service groups (EP-03 Step 6.5; PRD v0.2 §1 grouping). Copy is first
 * person and restates PRD facts; frontend development is described as a
 * capability in progress, not professional experience. Awaiting owner
 * review. Individual service pages (/services/[slug]) are a later Should.
 */

export type Service = {
  name: string;
  /** Marks a capability that is still developing. */
  developing?: boolean;
};

export type ServiceGroup = {
  id: string;
  /** Reserved for /services/[slug] or an in-page anchor. */
  slug: string;
  title: string;
  description: string;
  icon: LucideIcon;
  services: readonly Service[];
};

export const servicesIntro = {
  title: "Creative services",
  description:
    "I help turn ideas into clear, usable digital experiences, from research and interface design to visual identity and the web.",
} as const;

export const serviceGroups: readonly ServiceGroup[] = [
  {
    id: "svc-ux-product",
    slug: "ux-ui-product-design",
    title: "UX/UI & Product Design",
    description:
      "User-centred interfaces and product design for web and mobile, built on seven years of UX/UI practice.",
    icon: LayersIcon,
    services: [{ name: "UX/UI Design" }, { name: "Product Design" }],
  },
  {
    id: "svc-graphic-brand",
    slug: "graphic-brand-design",
    title: "Graphic & Brand Design",
    description:
      "Visual identities and graphic design that help a brand communicate clearly and consistently.",
    icon: PenToolIcon,
    services: [{ name: "Graphic Design" }, { name: "Brand Identity" }],
  },
  {
    id: "svc-web-frontend",
    slug: "web-frontend-development",
    title: "Web & Frontend Development",
    description:
      "Responsive website design, with frontend development as a growing skill I'm building through AI-assisted development.",
    icon: CodeXmlIcon,
    services: [{ name: "Web Design" }, { name: "Frontend Development", developing: true }],
  },
];

/** Services overview route (EP-04). */
export const servicesHref = "/services";

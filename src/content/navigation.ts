/*
 * Site navigation (PRD v0.2 §6 and the technical-design route contract).
 * Routes other than "/" are built in EP-03/EP-04; until then these links
 * resolve to the not-found page.
 */

export type NavItem = {
  label: string;
  href: string;
};

/** Header: Projects, About, Contact (the logo links Home). */
export const headerNavigation: readonly NavItem[] = [
  { label: "Projects", href: "/projects" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

/** Footer: "Work" is the footer label for /projects. */
export const footerNavigation: readonly NavItem[] = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services" },
  { label: "Work", href: "/projects" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
  { label: "Privacy", href: "/privacy" },
];

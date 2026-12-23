import type { Project } from "@/types/project";

/*
 * Portfolio projects (EP-03 Step 6.4).
 *
 * SAMPLE CONTENT: every entry below is a fictional placeholder concept, one
 * per proposed homepage category, labelled "Concept" wherever it appears.
 * None represents a client, employer, award, metric or outcome. Replace
 * them with authorized projects and approved images when supplied; images
 * go in /public/images/projects/<slug>/.
 */
export const projects: readonly Project[] = [
  {
    id: "prj-001",
    slug: "fitness-tracker-app",
    title: "Fitness Tracker App",
    category: "Mobile Application",
    summary:
      "Sample concept: a mobile app that helps people log workouts and build steady habits.",
    status: "concept",
    featured: true,
    featuredCaseStudy: true,
    caseStudyAvailable: false,
  },
  {
    id: "prj-002",
    slug: "studio-portfolio-website",
    title: "Studio Portfolio Website",
    category: "Website Design",
    summary:
      "Sample concept: a responsive portfolio website with bold typography and a minimal layout.",
    status: "concept",
    featured: true,
    featuredCaseStudy: true,
    caseStudyAvailable: false,
  },
  {
    id: "prj-003",
    slug: "inventory-management-system",
    title: "Inventory Management System",
    category: "Management System",
    summary:
      "Sample concept: an admin dashboard that keeps stock levels, orders and suppliers in one clear view.",
    status: "concept",
    featured: true,
    featuredCaseStudy: true,
    caseStudyAvailable: false,
  },
  {
    id: "prj-004",
    slug: "cafe-brand-identity",
    title: "Café Brand Identity",
    category: "Brand Identity",
    summary:
      "Sample concept: a small café's logo, colour palette and packaging system.",
    status: "concept",
    featured: true,
    featuredCaseStudy: false,
    caseStudyAvailable: false,
  },
];

export const featuredProjects = projects.filter((project) => project.featured);

export const featuredCaseStudies = projects.filter((project) => project.featuredCaseStudy);

/** Case-study URL, or undefined while the page does not exist yet. */
export function getCaseStudyHref(project: Project): string | undefined {
  return project.caseStudyAvailable ? `/projects/${project.slug}` : undefined;
}

/** Gallery route (EP-04). */
export const projectsIndexHref = "/projects";

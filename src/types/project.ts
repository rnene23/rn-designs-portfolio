/*
 * Portfolio project model (EP-03 Step 6.4). Shared by the homepage
 * sections now and by the gallery and case-study pages in EP-04.
 */

/** Proposed homepage categories (PRD v0.2 §4); extend as real work arrives. */
export type ProjectCategory =
  | "Mobile Application"
  | "Website Design"
  | "Management System"
  | "Brand Identity";

/**
 * authorized: real work the owner may publish.
 * concept: self-initiated or sample work, always labelled "Concept".
 */
export type ProjectStatus = "authorized" | "concept";

export type ProjectImage = {
  /** Path under /public (e.g. "/images/projects/slug/cover.jpg") or a static import. */
  src: string;
  /** Meaningful description of the visual. */
  alt: string;
};

export type Project = {
  /** Stable unique id, independent of the slug. */
  id: string;
  /** URL segment for /projects/[slug]; unique. */
  slug: string;
  title: string;
  category: ProjectCategory;
  /** One or two sentences; no invented clients, metrics or outcomes. */
  summary: string;
  /** Cover visual. Omit until an approved asset exists (a labelled placeholder shows). */
  image?: ProjectImage;
  status: ProjectStatus;
  /** Shown in the homepage Featured Projects grid. */
  featured: boolean;
  /** Shown in the homepage Featured Case Study section. */
  featuredCaseStudy: boolean;
  /**
   * True once /projects/[slug] exists (EP-04, Step 7). Until then cards and
   * CTAs say the case study is coming soon instead of linking to a 404.
   */
  caseStudyAvailable: boolean;
};

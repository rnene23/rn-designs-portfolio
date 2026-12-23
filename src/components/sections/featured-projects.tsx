import { ArrowRightIcon } from "lucide-react";
import Link from "next/link";
import * as React from "react";

import {
  ProjectCard,
  type ProjectCardTone,
} from "@/components/cards/project-card";
import { Section } from "@/components/layout/section";
import { getCaseStudyHref } from "@/content/projects";
import type { Project } from "@/types/project";

type FeaturedProjectsProps = {
  projects: readonly Project[];
  title?: string;
  description?: React.ReactNode;
  /** "View all projects" destination; omit to hide the link. */
  viewAllHref?: string;
  headingId?: string;
  className?: string;
};

/** Tile colours in order (wireframe: black, white, grey, lime). */
const tones: readonly ProjectCardTone[] = [
  "inverse",
  "surface",
  "secondary",
  "primary",
];

/*
 * From lg the four cards fan out slightly in 3D (outer cards lean more),
 * when the visitor allows motion. Decoration only.
 */
/** Fan-out angle per position (lg+, motion allowed; .work-tile in globals.css §6). */
const lean = ["10deg", "3deg", "-3deg", "-10deg"];

/*
 * Selected work (EP-03 Step 6.4, RN-001), styled to the homepage wireframe:
 * four coloured ProjectCard tiles, one per row on mobile, two on tablet and
 * four on desktop, with a "View all projects" link beside the heading.
 * Cards link to /projects/[slug] only once a case study exists; until then
 * each shows its Concept label. Server Component.
 */
function FeaturedProjects({
  projects,
  title = "Selected work",
  description,
  viewAllHref,
  headingId = "featured-projects-title",
  className,
}: FeaturedProjectsProps) {
  return (
    <Section
      spacing="compact"
      aria-labelledby={headingId}
      className={className}
    >
      <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-3">
        <div className="flex flex-col gap-3">
          <h2
            data-reveal=""
            id={headingId}
            className="text-h1 tracking-[-0.035em]"
          >
            {title}
          </h2>
          {description && (
            <p className="max-w-prose-width text-muted-foreground">
              {description}
            </p>
          )}
        </div>
        {viewAllHref && (
          <Link
            href={viewAllHref}
            className="group/link inline-flex min-h-11 items-center gap-2 rounded-sm text-caption font-semibold underline-offset-4 hover:underline"
          >
            View all projects
            <ArrowRightIcon
              aria-hidden="true"
              className="size-4 transition-transform duration-(--duration-regular) ease-emphasized group-hover/link:translate-x-1"
            />
          </Link>
        )}
      </div>
      <ul
        role="list"
        className="layout-grid mt-8 gap-y-gutter md:mt-10 lg:perspective-[1600px]"
      >
        {projects.map((project, index) => (
          <li
            key={project.id}
            data-reveal=""
            style={
              {
                "--lean": lean[index % lean.length],
              } as React.CSSProperties
            }
            className="work-tile col-span-4 lg:col-span-3"
          >
            <ProjectCard
              variant="tile"
              tone={tones[index % tones.length]}
              title={project.title}
              category={project.category}
              summary={project.summary}
              href={getCaseStudyHref(project)}
              image={project.image}
              status={project.status}
              preload={index === 0 && Boolean(project.image)}
              className="h-full"
            />
          </li>
        ))}
      </ul>
    </Section>
  );
}

export { FeaturedProjects, type FeaturedProjectsProps };

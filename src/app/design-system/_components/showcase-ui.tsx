import * as React from "react";

import { Section } from "@/components/layout/section";
import { cn } from "@/lib/utils";

/*
 * Showcase chrome only (group, subsection and example frames). Every
 * component demonstrated inside comes from src/components or src/features.
 */

export type SubsectionLink = { id: string; title: string };

type GroupProps = {
  id: string;
  title: string;
  description: string;
  subsections: readonly SubsectionLink[];
  children: React.ReactNode;
};

/** A top-level group (Foundations, Atoms, …) with its contents list. */
export function Group({ id, title, description, subsections, children }: GroupProps) {
  return (
    <Section
      id={id}
      aria-labelledby={`${id}-title`}
      spacing="compact"
      className="border-t border-border"
      containerClassName="flex flex-col gap-14"
    >
      <header className="flex flex-col gap-4">
        <p className="text-caption font-semibold tracking-wider text-accent-text uppercase">Group</p>
        <h2 id={`${id}-title`}>{title}</h2>
        <p className="max-w-prose-width text-muted-foreground">{description}</p>
        <ul className="flex flex-wrap gap-x-6 gap-y-1" aria-label={`${title} contents`}>
          {subsections.map((subsection) => (
            <li key={subsection.id}>
              <a
                href={`#${subsection.id}`}
                className="inline-flex min-h-11 items-center rounded-sm underline decoration-muted-foreground underline-offset-4 hover:decoration-foreground"
              >
                {subsection.title}
              </a>
            </li>
          ))}
        </ul>
      </header>
      {children}
    </Section>
  );
}

type SubsectionProps = {
  id: string;
  title: string;
  description?: React.ReactNode;
  children: React.ReactNode;
  className?: string;
};

/** A component or foundation within a group. */
export function Subsection({ id, title, description, children, className }: SubsectionProps) {
  return (
    <div id={id} className={cn("flex flex-col gap-6", className)} data-subsection={id}>
      <div className="flex flex-col gap-2">
        <h3 className="text-h3">{title}</h3>
        {description && (
          <p className="max-w-prose-width text-muted-foreground">{description}</p>
        )}
      </div>
      {children}
    </div>
  );
}

type ExampleProps = {
  label: string;
  children: React.ReactNode;
  className?: string;
  /** Classes for the content area. */
  contentClassName?: string;
};

/** A labelled demonstration frame. */
export function Example({ label, children, className, contentClassName }: ExampleProps) {
  return (
    <div className={cn("flex min-w-0 flex-col gap-3", className)}>
      <h4 className="text-caption font-semibold tracking-wider text-muted-foreground uppercase">
        {label}
      </h4>
      <div
        className={cn(
          "flex min-w-0 flex-wrap items-center gap-4 rounded-md border border-border p-5",
          contentClassName,
        )}
      >
        {children}
      </div>
    </div>
  );
}

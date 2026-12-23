import { Section } from "@/components/layout/section";
import { ProgressionCompare } from "@/components/sections/progression-compare";
import { SectionHeading } from "@/components/sections/section-heading";
import type { DesignProgression as DesignProgressionContent } from "@/types/progression";

type DesignProgressionProps = {
  content: DesignProgressionContent;
  headingId?: string;
  className?: string;
};

/*
 * Design progression (RN-016): heading and the interactive comparison. The
 * concept labelling is a chip on the comparison (owner, 23 Dec 2026: nothing
 * under the heading), with the full note for screen readers. The comparison (ProgressionCompare, client) in which three
 * registered stages of one screen are revealed by two draggable dividers.
 * Server Component; only the comparison ships JavaScript.
 */
function DesignProgression({ content, headingId = "design-progression-title", className }: DesignProgressionProps) {
  const { stages, dividers, aspectRatio, project } = content;
  const hasImages = stages.some((stage) => stage.image);

  return (
    <Section spacing="compact" aria-labelledby={headingId} className={className}>
      <SectionHeading id={headingId} title={content.title} description={content.description} layout="split" />
      <ProgressionCompare
        stages={stages}
        dividers={dividers}
        aspectRatio={aspectRatio}
        conceptNote={
          !hasImages || project?.status === "concept"
            ? project
              ? `Concept: ${project.title}. Earlier stages are reconstructed on the final layout for comparison.`
              : "Concept: placeholder stages until approved artefacts from one project are supplied."
            : undefined
        }
      />
    </Section>
  );
}

export { DesignProgression, type DesignProgressionProps };

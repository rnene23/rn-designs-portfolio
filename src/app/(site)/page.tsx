import { DesignProgression } from "@/components/sections/design-progression";
import { FeaturedCaseStudy } from "@/components/sections/featured-case-study";
import { FeaturedProjects } from "@/components/sections/featured-projects";
import { FinalCTA } from "@/components/sections/final-cta";
import { HeroSection } from "@/components/sections/hero-section";
import { ProcessSection } from "@/components/sections/process-section";
import { ServicesOverview } from "@/components/sections/services-overview";
import { finalCtaContent, heroContent, heroPortrait } from "@/content/home";
import { processIntro, processSteps } from "@/content/process";
import { homeProgression } from "@/content/progression";
import {
  featuredCaseStudies,
  featuredProjects,
  projectsIndexHref,
} from "@/content/projects";
import { serviceGroups, servicesIntro } from "@/content/services";
import { RequestResumeCTA, StartProjectCTA } from "@/features/cta/site-ctas";
import { Magnetic } from "@/features/motion/magnetic";
import { ScrollReveal } from "@/features/motion/scroll-reveal";

/*
 * Homepage (EP-03, RN-001), laid out to the owner's homepage wireframe
 * (docs/design-reference/, Dec 2026): hero, selected work, case studies,
 * design progression (RN-016, kept from the PRD although the wireframe
 * omits it), services, process and final CTA. Header and footer come from
 * the (site) layout.
 *
 * The portrait is the owner's photo (local only, git-ignored; see
 * src/content/home.ts). Temporary until assets and features exist: project images
 * and progression artefacts are labelled placeholders; every project is a
 * labelled sample concept; CTAs are the shared placeholders in
 * src/features/cta/site-ctas.tsx. Routes /projects, /services and
 * /projects/[slug] are built in EP-04.
 */
export default function HomePage() {
  return (
    <>
      <ScrollReveal />
      <HeroSection
        {...heroContent}
        portrait={heroPortrait}
        actions={
          <>
            <Magnetic>
              <StartProjectCTA />
            </Magnetic>
            <RequestResumeCTA />
          </>
        }
      />
      <FeaturedProjects
        projects={featuredProjects}
        viewAllHref={projectsIndexHref}
      />
      <FeaturedCaseStudy projects={featuredCaseStudies} />
      <DesignProgression content={homeProgression} />
      <ServicesOverview groups={serviceGroups} title={servicesIntro.title} />
      <ProcessSection steps={processSteps} title={processIntro.title} />
      <FinalCTA
        title={finalCtaContent.title}
        description={finalCtaContent.description}
        actions={
          <>
            <Magnetic>
              <StartProjectCTA tone="inverse" />
            </Magnetic>
            <Magnetic>
              <RequestResumeCTA tone="inverse" />
            </Magnetic>
          </>
        }
      />
    </>
  );
}

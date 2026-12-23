import {
  ClipboardListIcon,
  CodeXmlIcon,
  LayersIcon,
  PencilIcon,
  PenToolIcon,
  SearchIcon,
  SendIcon,
} from "lucide-react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { ProcessCard } from "@/components/cards/process-card";
import { ProjectCard } from "@/components/cards/project-card";
import { ServiceCard } from "@/components/cards/service-card";
import { FormField } from "@/components/forms/form-field";
import { Section } from "@/components/layout/section";
import { Footer } from "@/components/navigation/footer";
import { Header } from "@/components/navigation/header";
import { NavigationLink } from "@/components/navigation/navigation-link";
import { CTAGroup } from "@/components/sections/cta-group";
import { SectionHeading } from "@/components/sections/section-heading";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";

import { PlaceholderAction } from "@/app/design-system/_components/placeholder-action";

/*
 * Development-only showcase for the Step 5.8 molecules and organisms.
 * Served by `next dev` at /dev/patterns; production builds render 404 with
 * noindex and no title. All copy is labelled placeholder content: no
 * client claims, private assets or personal contact details. This is not a
 * homepage draft.
 */

const isProduction = process.env.NODE_ENV === "production";

export const metadata: Metadata = {
  title: isProduction ? undefined : "Pattern preview (development only)",
  robots: { index: false, follow: false },
};

const placeholderProjects = [
  { category: "Mobile application", status: "concept" },
  { category: "Website design", status: "concept" },
  { category: "Brand identity", status: "concept" },
] as const;

// Service groups approved in PRD v0.2 §1; descriptions are placeholders.
const services = [
  { icon: LayersIcon, title: "UX/UI & Product Design", href: "/services" },
  { icon: PenToolIcon, title: "Graphic & Brand Design" },
  { icon: CodeXmlIcon, title: "Web & Frontend Development" },
] as const;

// Six process steps approved in PRD v0.2 §4; descriptions are placeholders.
const steps = [
  { icon: SearchIcon, title: "Discover" },
  { icon: LayersIcon, title: "Research" },
  { icon: ClipboardListIcon, title: "Plan" },
  { icon: PencilIcon, title: "Design" },
  { icon: CodeXmlIcon, title: "Develop" },
  { icon: SendIcon, title: "Deliver" },
] as const;

export default function PatternPreviewPage() {
  if (isProduction) {
    notFound();
  }

  return (
    <>
      <Header actions={<PlaceholderAction label="Start a Project" />} mainContentId="main-content" sticky />

      <main id="main-content" tabIndex={-1} className="outline-none">
        <Section spacing="compact" aria-labelledby="intro">
          <p className="text-caption text-muted-foreground">
            Development only · not built for production · placeholder content
          </p>
          <h1 id="intro">Pattern preview</h1>
        </Section>

        <Section spacing="compact" aria-labelledby="headings" containerClassName="flex flex-col gap-12">
          <SectionHeading
            id="headings"
            eyebrow="SectionHeading · stacked"
            title="Placeholder section title"
            description="Placeholder description. Supporting copy sits under the title and is limited to a comfortable line length."
          />
          <SectionHeading
            as="h3"
            layout="split"
            eyebrow="SectionHeading · split"
            title="Split heading with description"
            description="Placeholder description. On desktop it moves to the right-hand columns; below 1024px it stacks under the title."
          >
            <CTAGroup label="Calls to action" className="pt-4">
              <PlaceholderAction label="Start a Project" />
              <PlaceholderAction label="Request My Résumé" variant="outline" />
            </CTAGroup>
          </SectionHeading>
        </Section>

        <Section spacing="compact" aria-labelledby="links" containerClassName="flex flex-col gap-6">
          <SectionHeading
            id="links"
            eyebrow="NavigationLink"
            title="Navigation links"
            description="The link to this page is marked as the current page (aria-current and an accent underline). Hover underlines the others."
          />
          <nav aria-label="Navigation link examples" data-testid="link-examples">
            <ul className="flex flex-wrap gap-x-8">
              <li>
                <NavigationLink href="/dev/patterns">This page</NavigationLink>
              </li>
              <li>
                <NavigationLink href="/projects">Projects</NavigationLink>
              </li>
            </ul>
            <ul className="mt-4 max-w-sm">
              <li>
                <NavigationLink href="/dev/patterns" variant="block">
                  This page (block)
                </NavigationLink>
              </li>
              <li>
                <NavigationLink href="/about" variant="block">
                  About (block)
                </NavigationLink>
              </li>
            </ul>
          </nav>
        </Section>

        <Section spacing="compact" aria-labelledby="projects" containerClassName="flex flex-col gap-8">
          <SectionHeading
            id="projects"
            eyebrow="ProjectCard"
            title="Placeholder projects"
            description="Labelled placeholders for the four featured work cards. Real cards need authorized visuals and approved copy."
            layout="split"
          />
          <ul className="layout-grid gap-y-6" data-testid="project-cards">
            {placeholderProjects.map((project, index) => (
              <li key={project.category} className="col-span-4 lg:col-span-3">
                <ProjectCard
                  title={`Placeholder project ${index + 1}`}
                  category={project.category}
                  summary="Placeholder summary. Replace with an authorized project and approved copy."
                  href="/projects"
                  status={project.status}
                />
              </li>
            ))}
            <li className="col-span-4 lg:col-span-3">
              <ProjectCard
                title="Image path test"
                category="Starter asset"
                summary="Checks the next/image path and scrim using the retained create-next-app logo."
                href="/projects"
                image={{ src: "/vercel.svg", alt: "Vercel triangle logo (starter asset used for testing)" }}
              />
            </li>
          </ul>
        </Section>

        <Section spacing="compact" aria-labelledby="services" containerClassName="flex flex-col gap-10">
          <SectionHeading
            id="services"
            eyebrow="ServiceCard"
            title="Service groups"
            description="The three approved homepage groups. Descriptions are placeholders."
          />
          <div className="layout-grid gap-y-10" data-testid="service-cards">
            {services.map((service) => (
              <ServiceCard
                key={service.title}
                icon={service.icon}
                title={service.title}
                description="Placeholder description of this service group."
                href={"href" in service ? service.href : undefined}
                className="col-span-4"
              />
            ))}
          </div>
        </Section>

        <Section spacing="compact" aria-labelledby="process" containerClassName="flex flex-col gap-10">
          <SectionHeading
            id="process"
            eyebrow="ProcessCard"
            title="Six-step process"
            description="Approved step names; descriptions are placeholders."
            layout="split"
          />
          <ol className="layout-grid gap-y-10" data-testid="process-cards">
            {steps.map((step, index) => (
              <ProcessCard
                key={step.title}
                step={index + 1}
                icon={step.icon}
                title={step.title}
                description="Placeholder description of this step."
                className="col-span-4"
              />
            ))}
          </ol>
        </Section>

        <Section spacing="compact" aria-labelledby="fields" containerClassName="flex flex-col gap-8">
          <SectionHeading
            id="fields"
            eyebrow="FormField"
            title="Form fields"
            description="Presentation only. Validation and submission are built in EP-05."
          />
          <div className="layout-grid gap-y-6" data-testid="form-fields">
            <FormField label="Full name" required className="col-span-4">
              {(field) => <Input {...field} autoComplete="name" />}
            </FormField>
            <FormField
              label="Email address"
              required
              error="Enter an email address in the format name@example.com."
              className="col-span-4"
              id="pattern-email"
            >
              {(field) => <Input {...field} type="email" autoComplete="email" defaultValue="name@" />}
            </FormField>
            <FormField
              label="Service required"
              required
              description="Choose the closest match."
              className="col-span-4"
              id="pattern-service"
            >
              {(field) => (
                <Select>
                  <SelectTrigger {...field} className="w-full">
                    <SelectValue placeholder="Select a service" />
                  </SelectTrigger>
                  <SelectContent>
                    {services.map((service) => (
                      <SelectItem key={service.title} value={service.title}>
                        {service.title}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              )}
            </FormField>
            <FormField
              label="Project description"
              description="Placeholder help text."
              className="col-span-4 md:col-span-8 lg:col-span-6"
            >
              {(field) => <Textarea {...field} />}
            </FormField>
          </div>
        </Section>
      </main>

      <Footer
        description="Placeholder statement. Final footer copy is pending approval."
        legal="Placeholder legal line."
      />
    </>
  );
}

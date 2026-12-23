import {
  ClipboardListIcon,
  CodeXmlIcon,
  LayersIcon,
  PencilIcon,
  PenToolIcon,
  SearchIcon,
  SendIcon,
} from "lucide-react";

import { ProcessCard } from "@/components/cards/process-card";
import { ProjectCard } from "@/components/cards/project-card";
import { ServiceCard } from "@/components/cards/service-card";
import { FormField } from "@/components/forms/form-field";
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

import { PlaceholderAction } from "./placeholder-action";
import { Example, Group, Subsection } from "./showcase-ui";

export const moleculesSubsections = [
  { id: "form-field", title: "FormField" },
  { id: "section-heading", title: "SectionHeading" },
  { id: "cta-group", title: "CTAGroup" },
  { id: "project-card", title: "ProjectCard" },
  { id: "service-card", title: "ServiceCard" },
  { id: "process-card", title: "ProcessCard" },
] as const;

// Approved names (PRD v0.2); all descriptions are sample copy.
const serviceGroups = [
  { icon: LayersIcon, title: "UX/UI & Product Design", href: "/services" },
  { icon: PenToolIcon, title: "Graphic & Brand Design" },
  { icon: CodeXmlIcon, title: "Web & Frontend Development" },
] as const;

const processSteps = [
  { icon: SearchIcon, title: "Discover" },
  { icon: LayersIcon, title: "Research" },
  { icon: ClipboardListIcon, title: "Plan" },
  { icon: PencilIcon, title: "Design" },
  { icon: CodeXmlIcon, title: "Develop" },
  { icon: SendIcon, title: "Deliver" },
] as const;

export function Molecules() {
  return (
    <Group
      id="molecules"
      title="Molecules"
      description="Small compositions of atoms (src/components/forms, sections and cards). All copy is labelled sample content."
      subsections={moleculesSubsections}
    >
      <Subsection
        id="form-field"
        title="FormField"
        description="Label, control, help text and error, wired with htmlFor and aria-describedby. Required is marked in text. Presentation only: validation arrives in EP-05."
      >
        <Example label="States" contentClassName="grid items-start gap-6 md:grid-cols-2">
          <FormField label="Full name" required id="ds-name">
            {(field) => <Input {...field} autoComplete="off" placeholder="Sample name" />}
          </FormField>
          <FormField label="Company name" description="Optional. Sample help text." id="ds-company">
            {(field) => <Input {...field} autoComplete="off" />}
          </FormField>
          <FormField
            label="Email address"
            required
            error="Enter an email address in the format name@example.com."
            id="ds-email"
          >
            {(field) => <Input {...field} type="email" autoComplete="off" defaultValue="name@" />}
          </FormField>
          <FormField label="Service required" required description="Choose the closest match." id="ds-service">
            {(field) => (
              <Select>
                <SelectTrigger {...field} className="w-full">
                  <SelectValue placeholder="Select a service" />
                </SelectTrigger>
                <SelectContent>
                  {serviceGroups.map((group) => (
                    <SelectItem key={group.title} value={group.title}>
                      {group.title}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            )}
          </FormField>
          <FormField
            label="Project description"
            required
            error="Describe the project in a few sentences."
            className="md:col-span-2"
            id="ds-message"
          >
            {(field) => <Textarea {...field} />}
          </FormField>
        </Example>
      </Subsection>

      <Subsection
        id="section-heading"
        title="SectionHeading"
        description="Eyebrow, heading and description on the layout grid; split moves the description to the right from 1024px."
      >
        <Example label="Stacked" contentClassName="block">
          <SectionHeading
            as="h3"
            eyebrow="Sample eyebrow"
            title="Sample section title"
            description="Sample description that sits under the title at a comfortable reading width."
          />
        </Example>
        <Example label="Split with CTAGroup" contentClassName="block">
          <SectionHeading
            as="h3"
            layout="split"
            title="Sample split heading"
            description="Sample description in the right-hand columns on desktop; stacked below 1024px."
          >
            <CTAGroup label="Sample calls to action" className="pt-4">
              <PlaceholderAction label="Start a Project" />
              <PlaceholderAction label="Request My Résumé" variant="outline" />
            </CTAGroup>
          </SectionHeading>
        </Example>
      </Subsection>

      <Subsection
        id="cta-group"
        title="CTAGroup"
        description="Lays out a primary and secondary action: stacked full-width below 640px, a row above. The buttons open placeholder dialogs (enquiry: EP-05; résumé: EP-03)."
      >
        <Example label="Default (stack on mobile)" contentClassName="block">
          <CTAGroup label="Primary and secondary actions">
            <PlaceholderAction label="Start a Project" />
            <PlaceholderAction label="Request My Résumé" variant="outline" />
          </CTAGroup>
        </Example>
        <Example label="Centred row" contentClassName="block">
          <CTAGroup stack="row" align="center">
            <PlaceholderAction label="Start a Project" />
            <PlaceholderAction label="Request My Résumé" variant="outline" />
          </CTAGroup>
        </Example>
      </Subsection>

      <Subsection
        id="project-card"
        title="ProjectCard"
        description="One link per card, named by its title; text on a dark scrim in both themes. Without an approved image it shows a labelled placeholder. Hover scales the image slightly; reduced motion removes it."
      >
        <ul className="layout-grid gap-y-6" data-testid="ds-project-cards">
          <li className="col-span-4 lg:col-span-3">
            <ProjectCard
              headingLevel="h4"
              title="Sample project one"
              category="Mobile application"
              summary="Sample summary. Replace with an authorized project and approved copy."
              href="/projects"
              status="concept"
            />
          </li>
          <li className="col-span-4 lg:col-span-3">
            <ProjectCard
              headingLevel="h4"
              title="Sample project two"
              category="Website design"
              summary="Sample summary. Replace with an authorized project and approved copy."
              href="/projects"
              status="concept"
            />
          </li>
          <li className="col-span-4 lg:col-span-3">
            <ProjectCard
              headingLevel="h4"
              title="Sample authorized layout"
              category="Brand identity"
              summary="Sample card without the Concept label (status: authorized)."
              href="/projects"
            />
          </li>
          <li className="col-span-4 lg:col-span-3">
            <ProjectCard
              headingLevel="h4"
              title="Image path sample"
              category="Starter asset"
              summary="Exercises next/image and the scrim with the retained create-next-app logo."
              href="/projects"
              image={{ src: "/vercel.svg", alt: "Vercel triangle logo (starter asset used as a sample)" }}
            />
          </li>
        </ul>
      </Subsection>

      <Subsection
        id="service-card"
        title="ServiceCard"
        description="Accent icon, title and description, no border. The first card links (whole card, underline on hover)."
      >
        <div className="layout-grid gap-y-10" data-testid="ds-service-cards">
          {serviceGroups.map((group) => (
            <ServiceCard
              key={group.title}
              headingLevel="h4"
              icon={group.icon}
              title={group.title}
              description="Sample description of this service group."
              href={"href" in group ? group.href : undefined}
              className="col-span-4"
            />
          ))}
        </div>
      </Subsection>

      <Subsection
        id="process-card"
        title="ProcessCard"
        description="The six approved steps as an ordered list; the step number is decorative."
      >
        <ol className="layout-grid gap-y-10" data-testid="ds-process-cards">
          {processSteps.map((step, index) => (
            <ProcessCard
              key={step.title}
              headingLevel="h4"
              step={index + 1}
              icon={step.icon}
              title={step.title}
              description="Sample description of this step."
              className="col-span-4"
            />
          ))}
        </ol>
      </Subsection>
    </Group>
  );
}

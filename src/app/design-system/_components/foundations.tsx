import {
  CssVarValue,
  ColorSwatch,
  ContrastTable,
  LayoutReadout,
  TypeSpecimen,
  UtilityValue,
} from "./live-tokens";
import { MotionDemo } from "./motion-demo";
import { Example, Group, Subsection } from "./showcase-ui";
import { ThemeStatus } from "./theme-status";

export const foundationsSubsections = [
  { id: "colour", title: "Colour" },
  { id: "contrast", title: "Contrast" },
  { id: "themes", title: "Themes" },
  { id: "typography", title: "Typography" },
  { id: "spacing", title: "Spacing" },
  { id: "radii", title: "Radii" },
  { id: "layout-grid", title: "Layout grid" },
  { id: "motion", title: "Motion" },
] as const;

const semanticColours = [
  { token: "background", use: "Page" },
  { token: "foreground", use: "Body text" },
  { token: "surface", use: "Raised areas, cards, popovers" },
  { token: "surface-foreground", use: "Text on surface" },
  { token: "primary", use: "Main CTA fill" },
  { token: "primary-foreground", use: "Text on primary" },
  { token: "primary-border", use: "Edge of primary fills" },
  { token: "secondary", use: "Secondary fills" },
  { token: "secondary-foreground", use: "Text on secondary" },
  { token: "muted", use: "Subdued areas" },
  { token: "muted-foreground", use: "Supporting text" },
  { token: "accent", use: "Brand highlight fill" },
  { token: "accent-foreground", use: "Text on accent" },
  { token: "accent-text", use: "Lime-family text and icons" },
  { token: "border", use: "Decorative dividers" },
  { token: "input", use: "Field and control boundaries" },
  { token: "focus", use: "Keyboard focus outline" },
  { token: "destructive", use: "Errors" },
  { token: "destructive-foreground", use: "Text on destructive" },
  { token: "success", use: "Confirmation" },
  { token: "success-foreground", use: "Text on success" },
  { token: "disabled", use: "Disabled fill" },
  { token: "disabled-foreground", use: "Disabled text" },
  { token: "overlay", use: "Dialog and Sheet backdrop" },
  { token: "scrim", use: "Panel over photography" },
  { token: "scrim-foreground", use: "Text on scrim" },
  { token: "scrim-muted", use: "Supporting text on scrim" },
] as const;

const primitives = [
  "rn-black",
  "rn-paper",
  "rn-lime",
  "rn-white",
  "rn-neutral-100",
  "rn-neutral-200",
  "rn-neutral-300",
  "rn-neutral-400",
  "rn-neutral-500",
  "rn-neutral-600",
  "rn-neutral-700",
  "rn-neutral-800",
  "rn-neutral-850",
  "rn-neutral-900",
  "rn-lime-700",
  "rn-red-400",
  "rn-red-700",
  "rn-green-400",
  "rn-green-700",
] as const;

const contrastPairs = [
  { fg: "foreground", bg: "background", kind: "text" },
  { fg: "foreground", bg: "surface", kind: "text" },
  { fg: "muted-foreground", bg: "background", kind: "text" },
  { fg: "muted-foreground", bg: "surface", kind: "text" },
  { fg: "muted-foreground", bg: "muted", kind: "text" },
  { fg: "accent-text", bg: "background", kind: "text" },
  { fg: "accent-text", bg: "surface", kind: "text" },
  { fg: "primary-foreground", bg: "primary", kind: "text" },
  { fg: "secondary-foreground", bg: "secondary", kind: "text" },
  { fg: "accent-foreground", bg: "accent", kind: "text" },
  { fg: "destructive", bg: "background", kind: "text" },
  { fg: "destructive-foreground", bg: "destructive", kind: "text" },
  { fg: "success", bg: "background", kind: "text" },
  { fg: "success-foreground", bg: "success", kind: "text" },
  { fg: "scrim-foreground", bg: "scrim", kind: "text" },
  { fg: "scrim-muted", bg: "scrim", kind: "text" },
  { fg: "input", bg: "background", kind: "ui" },
  { fg: "input", bg: "surface", kind: "ui" },
  { fg: "focus", bg: "background", kind: "ui" },
  { fg: "focus", bg: "surface", kind: "ui" },
  { fg: "primary-border", bg: "background", kind: "ui" },
  { fg: "disabled-foreground", bg: "disabled", kind: "exempt" },
] as const;

// Tailwind's 4px spacing scale (literal classes so they are generated).
const spacingSteps = [
  { className: "w-1", step: "1", px: 4 },
  { className: "w-2", step: "2", px: 8 },
  { className: "w-3", step: "3", px: 12 },
  { className: "w-4", step: "4", px: 16 },
  { className: "w-6", step: "6", px: 24 },
  { className: "w-8", step: "8", px: 32 },
  { className: "w-10", step: "10", px: 40 },
  { className: "w-12", step: "12", px: 48 },
  { className: "w-16", step: "16", px: 64 },
  { className: "w-20", step: "20", px: 80 },
  { className: "w-24", step: "24", px: 96 },
] as const;

const radii = [
  { className: "rounded-sm", use: "Badges, small surfaces" },
  { className: "rounded-md", use: "Buttons, fields, cards" },
  { className: "rounded-lg", use: "Dialogs" },
  { className: "rounded-xl", use: "Reserved" },
] as const;

export function Foundations() {
  return (
    <Group
      id="foundations"
      title="Foundations"
      description="Tokens from src/app/globals.css. Values below are read live from the stylesheet in the current theme and viewport, so they always match the implementation."
      subsections={foundationsSubsections}
    >
      <Subsection
        id="colour"
        title="Colour"
        description="Semantic tokens are what components use; they change with the theme. Primitives are the raw palette and are never used directly in components."
      >
        <Example
          label="Semantic tokens (current theme)"
          contentClassName="block"
        >
          <ul
            className="grid gap-x-6 gap-y-5 sm:grid-cols-2 lg:grid-cols-3"
            data-testid="semantic-swatches"
          >
            {semanticColours.map((colour) => (
              <ColorSwatch
                key={colour.token}
                token={colour.token}
                use={colour.use}
              />
            ))}
          </ul>
        </Example>
        <Example
          label="Primitives (theme-independent)"
          contentClassName="block"
        >
          <ul className="grid gap-x-6 gap-y-5 sm:grid-cols-2 lg:grid-cols-4">
            {primitives.map((token) => (
              <ColorSwatch key={token} token={token} />
            ))}
          </ul>
        </Example>
      </Subsection>

      <Subsection
        id="contrast"
        title="Contrast"
        description="WCAG 2.x ratios computed live for the current theme. Text needs 4.5:1; control boundaries and focus indicators need 3:1. Disabled controls are exempt. Switch the theme to check the other set."
      >
        <ContrastTable pairs={contrastPairs} />
      </Subsection>

      <Subsection
        id="themes"
        title="Themes"
        description="The first visit follows the operating-system preference. The switch stores an explicit choice in localStorage (rn-theme); Reset to system removes the override."
      >
        <Example label="Theme state">
          <ThemeStatus />
        </Example>
      </Subsection>

      <Subsection
        id="typography"
        title="Typography"
        description="Google Sans Flex for display and headings, Inter for body and UI. Sizes are fluid between 390px and 1440px; resize the window to watch the computed values change."
      >
        <div className="flex flex-col gap-6">
          <TypeSpecimen
            utility="text-display"
            label="Display, Google Sans Flex"
            family="font-display"
          >
            Designing digital experiences that work.
          </TypeSpecimen>
          <TypeSpecimen
            utility="text-h1"
            label="Heading 1"
            family="font-heading"
          >
            Sample heading one
          </TypeSpecimen>
          <TypeSpecimen
            utility="text-h2"
            label="Heading 2"
            family="font-heading"
          >
            Sample heading two
          </TypeSpecimen>
          <TypeSpecimen
            utility="text-h3"
            label="Heading 3"
            family="font-heading"
          >
            Sample heading three
          </TypeSpecimen>
          <TypeSpecimen
            utility="text-h4"
            label="Heading 4"
            family="font-heading"
          >
            Sample heading four
          </TypeSpecimen>
          <TypeSpecimen utility="text-body" label="Body, Inter">
            Sample body text. Design with purpose, built for impact. Long-form
            text is set at a comfortable size with generous line height.
          </TypeSpecimen>
          <TypeSpecimen utility="text-caption" label="Caption, Inter">
            Sample caption text for labels and supporting detail.
          </TypeSpecimen>
          <TypeSpecimen utility="text-button" label="Button label, Inter">
            Start a Project
          </TypeSpecimen>
        </div>
      </Subsection>

      <Subsection
        id="spacing"
        title="Spacing"
        description="Tailwind's 4px baseline (p-1 = 4px). Layout tokens step at the 768px and 1024px breakpoints."
      >
        <Example label="4px scale" contentClassName="block">
          <ul className="flex flex-col gap-2" data-testid="spacing-scale">
            {spacingSteps.map((step) => (
              <li
                key={step.step}
                className="flex items-center gap-4 text-caption"
              >
                <span className="w-24 shrink-0 text-muted-foreground">
                  <code className="text-foreground">{step.step}</code> ·{" "}
                  {step.px}px
                </span>
                <span
                  aria-hidden="true"
                  className={`h-3 rounded-sm bg-foreground ${step.className}`}
                />
              </li>
            ))}
          </ul>
        </Example>
        <Example
          label="Layout spacing tokens (current breakpoint)"
          contentClassName="grid gap-3 sm:grid-cols-2"
        >
          {[
            ["--page-padding", "px-page-padding · page side padding"],
            ["--gutter", "gap-gutter · column gutter"],
            ["--section-space", "py-section · section spacing"],
            ["--section-space-compact", "py-section-compact"],
            ["--layout-page", "max-w-page · page maximum"],
            ["--layout-prose", "max-w-prose-width · reading width"],
          ].map(([name, use]) => (
            <p key={name} className="flex flex-col text-caption">
              <code className="font-semibold">{name}</code>
              <CssVarValue name={name} />
              <span className="text-muted-foreground">{use}</span>
            </p>
          ))}
        </Example>
      </Subsection>

      <Subsection
        id="radii"
        title="Radii"
        description="Restrained corners derived from --radius."
      >
        <Example label="Radius scale">
          <p className="w-full text-caption">
            <code className="font-semibold">--radius</code>{" "}
            <CssVarValue name="--radius" />
          </p>
          {radii.map((radius) => (
            <div
              key={radius.className}
              className="flex flex-col gap-2 text-caption"
            >
              <span
                aria-hidden="true"
                className={`size-20 border-2 border-foreground bg-muted ${radius.className}`}
              />
              <code className="font-semibold">{radius.className}</code>
              <UtilityValue
                selector={`.${radius.className}`}
                property="border-radius"
              />
              <span className="text-muted-foreground">{radius.use}</span>
            </div>
          ))}
        </Example>
      </Subsection>

      <Subsection
        id="layout-grid"
        title="Layout grid"
        description="4 columns below 768px, 8 to 1023px, 12 from 1024px. Resize the window to see the grid and the readout change."
      >
        <LayoutReadout />
        <div
          aria-hidden="true"
          className="layout-grid"
          data-testid="grid-overlay"
        >
          {Array.from({ length: 12 }, (_, i) => (
            <div
              key={i}
              className={[
                "h-14 rounded-sm bg-accent/30 text-center text-caption leading-14",
                i >= 4 ? "hidden md:block" : "",
                i >= 8 ? "md:hidden lg:block" : "",
              ].join(" ")}
            >
              {i + 1}
            </div>
          ))}
        </div>
        <div
          className="layout-grid gap-y-4 text-caption"
          data-testid="grid-spans"
        >
          <div className="col-span-full rounded-sm border border-input p-3">
            col-span-full
          </div>
          <div className="col-span-4 rounded-sm border border-input p-3 lg:col-span-6">
            col-span-4 lg:col-span-6
          </div>
          <div className="col-span-4 rounded-sm border border-input p-3 lg:col-span-6">
            col-span-4 lg:col-span-6
          </div>
          <div className="col-span-4 rounded-sm border border-input p-3 lg:col-span-3">
            col-span-4 lg:col-span-3
          </div>
          <div className="col-span-4 rounded-sm border border-input p-3 lg:col-span-3">
            col-span-4 lg:col-span-3
          </div>
          <div className="col-span-4 rounded-sm border border-input p-3 lg:col-span-3">
            col-span-4 lg:col-span-3
          </div>
          <div className="col-span-4 rounded-sm border border-input p-3 lg:col-span-3">
            col-span-4 lg:col-span-3
          </div>
        </div>
      </Subsection>

      <Subsection
        id="motion"
        title="Motion"
        description="Duration and easing tokens. With reduced motion turned on in the operating system, transitions complete instantly."
      >
        <MotionDemo />
      </Subsection>
    </Group>
  );
}

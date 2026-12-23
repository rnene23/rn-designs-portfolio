import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";
import { ThemeSwitch } from "@/features/theme/theme-switch";

/*
 * Development-only layout examples (EP-02 Step 5.7). Served by `next dev`
 * at /dev/layout; production builds render 404 with noindex and no title.
 * Placeholder content only — not a homepage draft.
 */

const isProduction = process.env.NODE_ENV === "production";

export const metadata: Metadata = {
  title: isProduction ? undefined : "Layout preview (development only)",
  robots: { index: false, follow: false },
};

/** Visible column overlay: 12 cells; cells beyond the active count hide. */
function ColumnOverlay() {
  return (
    <div aria-hidden="true" className="layout-grid" data-testid="column-overlay">
      {Array.from({ length: 12 }, (_, i) => (
        <div
          key={i}
          className={[
            "h-16 rounded-sm bg-accent/25 text-center text-caption leading-16 text-foreground",
            i >= 4 ? "hidden md:block" : "",
            i >= 8 ? "md:hidden lg:block" : "",
          ].join(" ")}
        >
          {i + 1}
        </div>
      ))}
    </div>
  );
}

function Block({ label, className }: { label: string; className: string }) {
  return (
    <div
      className={`flex min-h-20 items-center rounded-sm border border-input p-3 text-caption ${className}`}
    >
      {label}
    </div>
  );
}

export default function LayoutPreviewPage() {
  if (isProduction) {
    notFound();
  }

  return (
    <main>
      <Container as="header" className="flex flex-wrap items-center justify-between gap-4 pt-12">
        <div>
          <p className="text-caption text-muted-foreground">
            Development only · not built for production
          </p>
          <h1>Layout preview</h1>
          <p className="mt-2 text-muted-foreground" data-testid="breakpoint">
            <span className="md:hidden">Mobile · 4 columns · 20px padding · 16px gutter</span>
            <span className="hidden md:inline lg:hidden">
              Tablet · 8 columns · 32px padding · 20px gutter
            </span>
            <span className="hidden lg:inline">
              Desktop · 12 columns · 64px padding · 24px gutter
            </span>
          </p>
        </div>
        <ThemeSwitch />
      </Container>

      <Section aria-labelledby="columns" spacing="compact" containerClassName="flex flex-col gap-6">
        <h2 id="columns" className="text-h3">
          Columns
        </h2>
        <ColumnOverlay />
        <div className="layout-grid" data-testid="spans">
          <Block label="full" className="col-span-full" />
          <Block label="4 · 4 · 6" className="col-span-4 lg:col-span-6" />
          <Block label="4 · 4 · 6" className="col-span-4 lg:col-span-6" />
          <Block label="4 · 8 · 4 (sidebar)" className="col-span-4 md:col-span-8 lg:col-span-4" />
          <Block label="4 · 8 · 8 (main)" className="col-span-4 md:col-span-8" />
        </div>
        <h3 className="text-h4">Card row (1 · 2 · 4 per row)</h3>
        <ul className="layout-grid" data-testid="cards">
          {["One", "Two", "Three", "Four"].map((card) => (
            <li key={card} className="col-span-4 lg:col-span-3">
              <Block label={`Card ${card}`} className="min-h-40 bg-surface" />
            </li>
          ))}
        </ul>
      </Section>

      <Section aria-labelledby="spacing" className="bg-surface" containerClassName="flex flex-col gap-4">
        <h2 id="spacing" className="text-h3">
          Section spacing (default: 64 · 80 · 120px)
        </h2>
        <p className="max-w-prose-width text-muted-foreground">
          This band uses the default Section spacing with a surface background
          that spans the full viewport width while the content stays inside
          the Container. Long-form text is limited to 65 characters per line
          with max-w-prose-width.
        </p>
      </Section>

      <Section aria-labelledby="compact" spacing="compact" containerClassName="flex flex-col gap-4">
        <h2 id="compact" className="text-h3">
          Compact spacing (40 · 48 · 64px)
        </h2>
        <p className="font-display text-display">Designing digital experiences that work.</p>
        <p data-testid="long-content">
          Unbroken content must wrap: https://example.com/a-very-long-path/that-should-never-cause-horizontal-scrolling-on-small-screens
          and Supercalifragilisticexpialidociousdesignsystemword.
        </p>
      </Section>

      <Section aria-labelledby="bleed" bleed className="bg-muted">
        <div className="h-24 w-full bg-accent/25" data-testid="bleed" />
        <Container>
          <h2 id="bleed" className="py-6 text-h4">
            Full-bleed band (Section bleed) with a Container for its text
          </h2>
        </Container>
      </Section>
    </main>
  );
}

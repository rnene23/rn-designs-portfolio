import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { Container } from "@/components/layout/container";
import { ThemeSwitch } from "@/features/theme/theme-switch";

import { ThemeStatus } from "@/app/design-system/_components/theme-status";

/*
 * Development-only preview for the theme system (EP-02 Step 5.5).
 * Served by `next dev` at /dev/theme. In production builds it renders the
 * 404 page (notFound() also adds robots noindex), so no unfinished showcase
 * is exposed. Remove or replace once real pages use the switch.
 */

const isProduction = process.env.NODE_ENV === "production";

export const metadata: Metadata = {
  // No page-specific title in production, so the 404 reveals nothing.
  title: isProduction ? undefined : "Theme preview (development only)",
  robots: { index: false, follow: false },
};

const swatches = [
  { name: "background", className: "bg-background text-foreground" },
  { name: "surface", className: "bg-surface text-surface-foreground" },
  { name: "primary", className: "bg-primary text-primary-foreground" },
  { name: "secondary", className: "bg-secondary text-secondary-foreground" },
  { name: "muted", className: "bg-muted text-muted-foreground" },
  { name: "accent", className: "bg-accent text-accent-foreground" },
  {
    name: "destructive",
    className: "bg-destructive text-destructive-foreground",
  },
  { name: "success", className: "bg-success text-success-foreground" },
  { name: "disabled", className: "bg-disabled text-disabled-foreground" },
] as const;

export default function ThemePreviewPage() {
  if (isProduction) {
    notFound();
  }

  return (
    <Container as="main" className="flex flex-col gap-10 py-12">
      <header className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-caption text-muted-foreground">
            Development only · not built for production
          </p>
          <h1>Theme preview</h1>
        </div>
        <ThemeSwitch />
      </header>

      <ThemeStatus />

      <section aria-labelledby="swatches" className="flex flex-col gap-4">
        <h2 id="swatches" className="text-h3">
          Semantic colours
        </h2>
        <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {swatches.map((swatch) => (
            <li
              key={swatch.name}
              className={`rounded-lg border border-border p-4 ${swatch.className}`}
            >
              <span className="font-medium">{swatch.name}</span> · Aa text
            </li>
          ))}
        </ul>
        <div className="flex flex-col gap-2 rounded-lg bg-surface p-4">
          <p className="text-accent-text">accent-text on surface</p>
          <p className="text-destructive">destructive text on surface</p>
          <p className="text-success">success text on surface</p>
          <p className="text-muted-foreground">muted-foreground on surface</p>
          <div className="h-10 rounded-md border border-input bg-background px-3 py-2 text-muted-foreground">
            input boundary (border-input)
          </div>
        </div>
      </section>

      <section aria-labelledby="type" className="flex flex-col gap-3">
        <h2 id="type" className="text-h3">
          Type in context
        </h2>
        <p className="font-display text-display">Designing digital experiences that work.</p>
        <p className="max-w-prose-width">
          Body text in Inter at the body scale. Design with purpose, built for
          impact.
        </p>
        <small className="text-muted-foreground">Caption text</small>
      </section>

      <nav aria-label="Preview navigation">
        <Link href="/" className="underline underline-offset-4">
          Go to the starter page (client-side navigation keeps the theme)
        </Link>
      </nav>
    </Container>
  );
}

import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { Container } from "@/components/layout/container";
import { Footer } from "@/components/navigation/footer";
import { Header } from "@/components/navigation/header";
import { navigationLinkVariants } from "@/components/navigation/navigation-link-variants";
import { ThemeSwitch } from "@/features/theme/theme-switch";

import { Atoms } from "./_components/atoms";
import { Foundations } from "./_components/foundations";
import { Molecules } from "./_components/molecules";
import { Organisms } from "./_components/organisms";
import { PlaceholderAction } from "./_components/placeholder-action";

/*
 * Design-system showcase (EP-02 Step 5.9): development only.
 *
 * `next dev` serves it at /design-system. In production builds and
 * deployments (NODE_ENV === "production") the page calls notFound(), so it
 * renders the 404 page with robots noindex and no showcase content or
 * title. Every component shown is imported from src/components or
 * src/features; files under ./_components are showcase chrome and
 * development aids only (the underscore keeps them out of routing).
 */

const isProduction = process.env.NODE_ENV === "production";

export const metadata: Metadata = {
  title: isProduction ? undefined : "Design system (development only)",
  robots: { index: false, follow: false },
};

const groups = [
  { id: "foundations", title: "Foundations" },
  { id: "atoms", title: "Atoms" },
  { id: "molecules", title: "Molecules" },
  { id: "organisms", title: "Organisms" },
] as const;

export default function DesignSystemPage() {
  if (isProduction) {
    notFound();
  }

  return (
    <>
      <div id="page-top">
        <Header actions={<PlaceholderAction label="Start a Project" />} mainContentId="main-content" />
      </div>

      <div data-sticky-chrome className="sticky top-0 z-30 border-y border-border bg-background">
        <Container className="flex items-center justify-between gap-4 py-1">
          <nav aria-label="Design system">
            <ul className="flex flex-wrap gap-x-6">
              {groups.map((group) => (
                <li key={group.id}>
                  <a href={`#${group.id}`} className={navigationLinkVariants()}>
                    {group.title}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <ThemeSwitch className="shrink-0" />
        </Container>
      </div>

      <main id="main-content" tabIndex={-1} className="outline-none">
        <Container className="flex flex-col gap-4 py-section-compact">
          <p className="text-caption font-semibold tracking-wider text-accent-text uppercase">
            Development only · not available in production
          </p>
          <h1>Design system</h1>
          <p className="max-w-prose-width text-muted-foreground">
            The RN Designs tokens and components implemented in EP-02, rendered from the real
            source. All copy is labelled sample content; no confidential assets, client work or
            personal contact details are used. Links to site routes show the not-found page until
            those routes are built.
          </p>
        </Container>

        <Foundations />
        <Atoms />
        <Molecules />
        <Organisms />
      </main>

      <div id="page-footer">
        <Footer
          description="Sample statement. Final footer copy is pending approval."
          legal="Sample legal line · development showcase"
        />
      </div>
    </>
  );
}

import { Footer } from "@/components/navigation/footer";
import { Header } from "@/components/navigation/header";
import { footerContent } from "@/content/site";
import { StartProjectCTA } from "@/features/cta/site-ctas";
import { ScrollState } from "@/features/motion/scroll-state";

/*
 * Public-site chrome (EP-03 Steps 6.2 and 6.9). Every public route lives in
 * this (site) route group, so it shares the Header and Footer without
 * changing URLs. The root layout's ThemeProvider wraps this layout, so both
 * follow the light and dark themes. Development showcases (/design-system,
 * /dev/*) sit outside the group and render their own instances, so they
 * never show two.
 *
 * The layout owns <main>: pages render their content inside it, and the
 * Header's skip link targets it. Both use the floating pill variant from the
 * owner's homepage wireframe (the footer statement is not shown there; it
 * stays in src/content/site.ts). Start a Project uses the shared site CTA
 * (currently a placeholder; see src/features/cta/site-ctas.tsx).
 */
export default function SiteLayout({ children }: LayoutProps<"/">) {
  return (
    <>
      <ScrollState />
      <Header
        variant="floating"
        sticky
        showThemeSwitch
        mainContentId="main-content"
        actions={<StartProjectCTA tone="header" />}
      />
      <main
        id="main-content"
        tabIndex={-1}
        className="flex flex-1 flex-col outline-none"
      >
        {children}
      </main>
      <Footer variant="floating" showThemeSwitch={false} legal={footerContent.legal} />
    </>
  );
}

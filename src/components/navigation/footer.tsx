import * as React from "react";

import { Container } from "@/components/layout/container";
import { BrandLink } from "@/components/navigation/brand-link";
import { NavigationLink } from "@/components/navigation/navigation-link";
import { footerNavigation, type NavItem } from "@/content/navigation";
import { ThemeSwitch } from "@/features/theme/theme-switch";
import { cn } from "@/lib/utils";

type FooterProps = {
  /** Links; defaults to Home, Services, Work, About, Contact, Privacy. */
  items?: readonly NavItem[];
  /** Short statement beside the wordmark. Must be approved, truthful copy. */
  description?: React.ReactNode;
  /** Small print under the main row (e.g. copyright, supplied by the page). */
  legal?: React.ReactNode;
  /** Show the theme switch. Default true. */
  showThemeSwitch?: boolean;
  /**
   * bar (default): bordered band. floating: one rounded surface pill from
   * lg (wordmark, links, theme switch, legal), a rounded card below lg
   * (homepage wireframe).
   */
  variant?: "bar" | "floating";
  className?: string;
};

/*
 * Compact site footer (PRD §6): wordmark and statement, footer navigation
 * and the theme switch. Stacks on mobile; one row from lg. Server
 * Component. Copyright years are passed in through `legal` rather than
 * computed here, because reading the current time would make the
 * prerendered page dynamic under cacheComponents.
 */
function Footer({
  items = footerNavigation,
  description,
  legal,
  showThemeSwitch = true,
  variant = "bar",
  className,
}: FooterProps) {
  if (variant === "floating") {
    return (
      <footer
        data-slot="footer"
        data-variant="floating"
        className={cn(
          "bg-background px-page-padding pt-4 pb-6 md:pb-8",
          className,
        )}
      >
        {/* Menu centred: stacked and centred below lg; from lg three columns
            (brand | menu | legal) with equal side columns. */}
        <Container data-reveal="" className="flex max-w-[calc(var(--layout-page)-2*var(--page-padding))] flex-col items-center gap-5 rounded-panel bg-surface px-6 py-6 text-center shadow-tile lg:grid lg:grid-cols-[1fr_auto_1fr] lg:gap-8 lg:rounded-full lg:py-3 lg:pr-8 lg:pl-8 lg:text-left">
          <div className="flex flex-col items-center gap-2 lg:items-start lg:justify-self-start">
            <BrandLink className="shrink-0" />
            {description && (
              <p className="max-w-80 text-caption text-muted-foreground">
                {description}
              </p>
            )}
          </div>
          <nav aria-label="Footer">
            <ul className="flex flex-wrap justify-center gap-x-6 gap-y-1">
              {items.map((item) => (
                <li key={item.href}>
                  <NavigationLink href={item.href} className="text-caption">
                    {item.label}
                  </NavigationLink>
                </li>
              ))}
            </ul>
          </nav>
          <div className="flex flex-wrap items-center justify-center gap-4 lg:justify-self-end">
            {legal && (
              <div className="text-caption text-muted-foreground">{legal}</div>
            )}
            {showThemeSwitch && <ThemeSwitch />}
          </div>
        </Container>
      </footer>
    );
  }

  return (
    <footer data-slot="footer" className={cn("bg-background", className)}>
      <Container className="flex flex-col gap-6 border-t border-border py-8 lg:py-10">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:gap-10">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-6 lg:min-w-0 lg:flex-1">
            <BrandLink className="shrink-0" />
            {description && (
              <p className="max-w-80 text-caption text-muted-foreground sm:border-l sm:border-border sm:pl-6">
                {description}
              </p>
            )}
          </div>
          <nav aria-label="Footer">
            <ul className="flex flex-wrap gap-x-6 gap-y-1 lg:gap-x-8">
              {items.map((item) => (
                <li key={item.href}>
                  <NavigationLink href={item.href}>{item.label}</NavigationLink>
                </li>
              ))}
            </ul>
          </nav>
          {showThemeSwitch && (
            <ThemeSwitch className="self-start lg:self-auto" />
          )}
        </div>
        {legal && (
          <div className="text-caption text-muted-foreground">{legal}</div>
        )}
      </Container>
    </footer>
  );
}

export { Footer, type FooterProps };

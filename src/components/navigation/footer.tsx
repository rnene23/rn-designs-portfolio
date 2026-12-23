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
  className,
}: FooterProps) {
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
          {showThemeSwitch && <ThemeSwitch className="self-start lg:self-auto" />}
        </div>
        {legal && <div className="text-caption text-muted-foreground">{legal}</div>}
      </Container>
    </footer>
  );
}

export { Footer, type FooterProps };

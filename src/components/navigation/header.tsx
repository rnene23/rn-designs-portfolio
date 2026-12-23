import * as React from "react";

import { Container } from "@/components/layout/container";
import { BrandLink } from "@/components/navigation/brand-link";
import { MobileNavigation } from "@/components/navigation/mobile-navigation";
import { NavigationLink } from "@/components/navigation/navigation-link";
import { headerNavigation, type NavItem } from "@/content/navigation";
import { ThemeSwitch } from "@/features/theme/theme-switch";
import { cn } from "@/lib/utils";

type HeaderProps = {
  /** Navigation links; defaults to Projects, About, Contact. */
  items?: readonly NavItem[];
  /**
   * Calls to action (normally Start a Project). Rendered in the bar from
   * the sm breakpoint and inside the mobile menu, so pass elements that can
   * be rendered twice (no fixed ids).
   */
  actions?: React.ReactNode;
  /** Stick to the top of the viewport while scrolling. Default false. */
  sticky?: boolean;
  /**
   * id of the page's main content. When set, a "Skip to content" link is
   * the first focusable element and becomes visible on focus.
   */
  mainContentId?: string;
  /**
   * bar (default): full-width bar on the page background.
   * floating: a rounded surface pill inset from the page edges, with the
   * links centred (homepage wireframe).
   */
  variant?: "bar" | "floating";
  /**
   * Show the light/dark theme switch in the bar, before the actions, at
   * every width (it then leaves the mobile menu, so it appears once).
   * Default false.
   */
  showThemeSwitch?: boolean;
  className?: string;
};

/*
 * Site header (PRD §6): RN. home link, Projects / About / Contact and the
 * Start a Project action. From md (768px) the links are inline; below md
 * they move into MobileNavigation. Server Component; only the links and the
 * mobile menu are client islands.
 */
function Header({
  items = headerNavigation,
  actions,
  sticky = false,
  mainContentId,
  variant = "bar",
  showThemeSwitch = false,
  className,
}: HeaderProps) {
  const floating = variant === "floating";

  return (
    <header
      data-slot="header"
      data-variant={variant}
      data-sticky-chrome={sticky ? "" : undefined}
      className={cn(
        floating ? "pointer-events-none" : "bg-background",
        floating && "px-page-padding pt-3 md:pt-5",
        sticky && "sticky top-0 z-40",
        className,
      )}
    >
      {mainContentId && (
        <a
          href={`#${mainContentId}`}
          className="sr-only rounded-sm bg-background px-3 py-2 text-foreground focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:z-50"
        >
          Skip to content
        </a>
      )}
      <Container
        className={cn(
          "flex items-center justify-between gap-4",
          floating
            ? cn(
                "pointer-events-auto relative min-h-16 max-w-[calc(var(--layout-page)-2*var(--page-padding))] rounded-full bg-surface py-2 pr-2 pl-6 shadow-tile transition-shadow duration-(--duration-regular)",
                // md+: three columns (brand | menu | actions) with equal
                // side columns, so the menu sits at the true centre of the pill.
                // Symmetric padding (logo inset by margin) keeps the centre exact.
                "md:grid md:grid-cols-[1fr_auto_1fr] md:pl-2 md:[&>a:first-child]:ml-6 md:[&>a:first-child]:justify-self-start",
              )
            : "min-h-16 py-2 md:min-h-20",
        )}
      >
        <BrandLink />
        <div
          className={cn(
            "flex items-center gap-2 md:gap-8",
            floating && "md:contents",
          )}
        >
          <nav aria-label="Main" className="hidden md:block">
            <ul className="flex items-center gap-8">
              {items.map((item) => (
                <li key={item.href}>
                  <NavigationLink href={item.href} className="text-[0.9375rem]">
                    {item.label}
                  </NavigationLink>
                </li>
              ))}
            </ul>
          </nav>
          {(showThemeSwitch || actions) && (
            <div className="flex items-center gap-3 justify-self-end">
              {showThemeSwitch && <ThemeSwitch />}
              {actions && (
                <div className="hidden items-center gap-3 sm:flex">
                  {actions}
                </div>
              )}
            </div>
          )}
          <MobileNavigation
            items={items}
            actions={actions}
            showThemeSwitch={!showThemeSwitch}
            className="md:hidden"
          />
        </div>
        {floating && (
          <span
            aria-hidden="true"
            className="scroll-progress pointer-events-none absolute inset-x-8 bottom-0 h-0.5 rounded-full bg-accent-text"
          />
        )}
      </Container>
    </header>
  );
}

export { Header, type HeaderProps };

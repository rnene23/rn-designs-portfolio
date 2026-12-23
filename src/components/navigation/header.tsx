import * as React from "react";

import { Container } from "@/components/layout/container";
import { BrandLink } from "@/components/navigation/brand-link";
import { MobileNavigation } from "@/components/navigation/mobile-navigation";
import { NavigationLink } from "@/components/navigation/navigation-link";
import { headerNavigation, type NavItem } from "@/content/navigation";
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
  className,
}: HeaderProps) {
  return (
    <header
      data-slot="header"
      className={cn(
        "bg-background",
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
      <Container className="flex min-h-16 items-center justify-between gap-4 py-2 md:min-h-20">
        <BrandLink />
        <div className="flex items-center gap-2 md:gap-8">
          <nav aria-label="Main" className="hidden md:block">
            <ul className="flex items-center gap-8">
              {items.map((item) => (
                <li key={item.href}>
                  <NavigationLink href={item.href}>{item.label}</NavigationLink>
                </li>
              ))}
            </ul>
          </nav>
          {actions && (
            <div className="hidden items-center gap-3 sm:flex">{actions}</div>
          )}
          <MobileNavigation items={items} actions={actions} className="md:hidden" />
        </div>
      </Container>
    </header>
  );
}

export { Header, type HeaderProps };

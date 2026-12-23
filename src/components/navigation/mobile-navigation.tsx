"use client";

import { MenuIcon } from "lucide-react";
import * as React from "react";

import { NavigationLink } from "@/components/navigation/navigation-link";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import type { NavItem } from "@/content/navigation";
import { ThemeSwitch } from "@/features/theme/theme-switch";
import { cn } from "@/lib/utils";

type MobileNavigationProps = {
  items: readonly NavItem[];
  /** Calls to action shown below the links, e.g. Start a Project. */
  actions?: React.ReactNode;
  /** Show the theme switch in the menu. Default true. */
  showThemeSwitch?: boolean;
  /**
   * Close the menu when the viewport reaches the desktop layout (md), where
   * Header shows inline links. Default true; turn off for standalone use.
   */
  closeOnDesktop?: boolean;
  /** Classes for the trigger button (Header hides it from md up). */
  className?: string;
};

/** Matches Tailwind's md breakpoint, where Header shows the inline links. */
const DESKTOP_QUERY = "(width >= 48rem)";

/*
 * Mobile navigation: a menu button that opens a right-hand Sheet (Radix
 * Dialog) with the site links, optional actions and the theme switch.
 * Radix provides aria-expanded/aria-controls on the trigger, focus trapping,
 * Escape to close and focus return to the trigger. Choosing a link closes
 * the menu; so does widening the viewport to the desktop layout.
 */
function MobileNavigation({
  items,
  actions,
  showThemeSwitch = true,
  closeOnDesktop = true,
  className,
}: MobileNavigationProps) {
  const [open, setOpen] = React.useState(false);

  React.useEffect(() => {
    if (!open || !closeOnDesktop) return;
    const query = window.matchMedia(DESKTOP_QUERY);
    const close = () => {
      if (query.matches) setOpen(false);
    };
    close();
    query.addEventListener("change", close);
    return () => query.removeEventListener("change", close);
  }, [open, closeOnDesktop]);

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger asChild>
        <Button
          variant="ghost"
          size="icon"
          aria-label="Open menu"
          className={cn(className)}
        >
          <MenuIcon />
        </Button>
      </SheetTrigger>
      <SheetContent side="right" className="flex flex-col">
        <SheetHeader>
          <SheetTitle>Menu</SheetTitle>
          <SheetDescription className="sr-only">Site navigation</SheetDescription>
        </SheetHeader>
        <nav aria-label="Main" className="px-5">
          <ul className="flex flex-col gap-1">
            {items.map((item, index) => (
              <li
                key={item.href}
                data-slide="next"
                style={{ animationDelay: `${120 + index * 60}ms` }}
              >
                <NavigationLink
                  href={item.href}
                  variant="block"
                  onClick={() => setOpen(false)}
                >
                  {item.label}
                </NavigationLink>
              </li>
            ))}
          </ul>
        </nav>
        {(actions || showThemeSwitch) && (
          <SheetFooter className="mt-auto gap-5 border-t border-border p-5">
            {actions && (
              <div className="flex flex-col gap-3 *:w-full">{actions}</div>
            )}
            {showThemeSwitch && (
              <div className="flex items-center justify-between gap-4">
                <span className="text-caption text-muted-foreground">Theme</span>
                <ThemeSwitch />
              </div>
            )}
          </SheetFooter>
        )}
      </SheetContent>
    </Sheet>
  );
}

export { MobileNavigation, type MobileNavigationProps };

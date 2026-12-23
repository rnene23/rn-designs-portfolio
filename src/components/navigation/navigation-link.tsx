"use client";

import { type VariantProps } from "class-variance-authority";
import Link from "next/link";
import { usePathname } from "next/navigation";
import * as React from "react";

import { navigationLinkVariants } from "@/components/navigation/navigation-link-variants";
import { cn } from "@/lib/utils";

type NavigationLinkProps = Omit<React.ComponentProps<typeof Link>, "href"> &
  VariantProps<typeof navigationLinkVariants> & {
    href: string;
    /**
     * Match only the exact path. Defaults to true for "/" and false
     * otherwise, so /projects stays current on /projects/[slug].
     */
    exact?: boolean;
  };

function isCurrentPath(pathname: string, href: string, exact: boolean) {
  if (exact) return pathname === href;
  return pathname === href || pathname.startsWith(`${href}/`);
}

/*
 * Site navigation link: next/link with aria-current="page" for the current
 * route. A Client Component because it reads usePathname(); with
 * cacheComponents enabled, wrap it (or a parent) in <Suspense> on routes
 * whose params are not known at build time.
 */
function NavigationLink({
  href,
  exact = href === "/",
  variant,
  className,
  ...props
}: NavigationLinkProps) {
  const pathname = usePathname();
  const current = isCurrentPath(pathname, href, exact);

  return (
    <Link
      data-slot="navigation-link"
      href={href}
      aria-current={current ? "page" : undefined}
      className={cn(navigationLinkVariants({ variant }), className)}
      {...props}
    />
  );
}

export { NavigationLink, type NavigationLinkProps };

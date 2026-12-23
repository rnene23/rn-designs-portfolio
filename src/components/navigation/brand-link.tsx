import Link from "next/link";

import { cn } from "@/lib/utils";

type BrandLinkProps = {
  /** Accessible name of the home link. "RN Designs" is the working label. */
  label?: string;
  className?: string;
};

/*
 * Home link with the "RN." text wordmark from the approved mockup. This is a
 * placeholder until the approved logo asset (light and dark variants) is
 * supplied; swap the inner markup without changing the API.
 */
function BrandLink({ label = "RN Designs home", className }: BrandLinkProps) {
  return (
    <Link
      href="/"
      aria-label={label}
      data-slot="brand-link"
      className={cn(
        "inline-flex min-h-11 items-center rounded-sm font-display text-h3 leading-none font-bold tracking-tight text-foreground",
        className,
      )}
    >
      RN<span className="text-accent-text">.</span>
    </Link>
  );
}

export { BrandLink, type BrandLinkProps };

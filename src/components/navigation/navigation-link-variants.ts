import { cva } from "class-variance-authority";

/*
 * NavigationLink styles, in a module without "use client" so Server
 * Components can style plain anchors (for example in-page links) the same way.
 */
export const navigationLinkVariants = cva(
  [
    "rounded-sm text-foreground underline-offset-8 transition-colors duration-(--duration-fast)",
    "decoration-2 hover:underline hover:decoration-muted-foreground",
    // Current page: persistent underline in the accent text colour. The
    // state is also exposed as aria-current, so it never relies on colour.
    "aria-[current=page]:underline aria-[current=page]:decoration-accent-text",
  ],
  {
    variants: {
      variant: {
        /** Header and footer: body-size text with a 44px tall hit area. */
        inline: "inline-flex min-h-11 items-center font-medium",
        /** Mobile navigation: large heading-style rows. */
        block: "flex min-h-12 w-full items-center py-2 font-heading text-h3",
      },
    },
    defaultVariants: { variant: "inline" },
  },
);

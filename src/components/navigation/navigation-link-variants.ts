import { cva } from "class-variance-authority";

/*
 * NavigationLink styles, in a module without "use client" so Server
 * Components can style plain anchors (for example in-page links) the same way.
 */
export const navigationLinkVariants = cva(
  [
    // The underline is always present but transparent, so hover can fade it
    // in and slide it up (offset 10px → 6px) instead of snapping on.
    "rounded-sm text-foreground underline decoration-transparent decoration-2 underline-offset-[10px]",
    "transition-[color,text-decoration-color,text-underline-offset] duration-(--duration-regular) ease-emphasized",
    "hover:decoration-muted-foreground hover:underline-offset-[6px]",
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

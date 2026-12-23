import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { Loader2Icon } from "lucide-react";
import { Slot } from "radix-ui";

import { cn } from "@/lib/utils";

/*
 * Button (shadcn/ui radix-nova base, customised for RN Designs).
 * Focus: global :focus-visible outline (no ring override).
 * States: hover, active (1px press), disabled (disabled tokens), loading
 * (aria-busy, spinner, clicks ignored, stays focusable), aria-invalid.
 */
const buttonVariants = cva(
  [
    "group/button relative inline-flex max-w-full cursor-pointer items-center justify-center gap-2 rounded-md border bg-clip-padding text-center text-button text-balance select-none",
    "transition-colors duration-(--duration-fast)",
    "active:not-aria-[haspopup]:translate-y-px",
    "disabled:pointer-events-none disabled:border-transparent disabled:bg-disabled disabled:text-disabled-foreground",
    "aria-invalid:border-destructive",
    "data-loading:cursor-progress",
    "[&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
  ].join(" "),
  {
    variants: {
      variant: {
        /** Main call to action (Start a Project). Lime in both themes. */
        default:
          "border-primary-border bg-primary text-primary-foreground hover:bg-primary/85",
        /** Secondary call to action (Request My Résumé); inverts on hover. */
        outline:
          "border-foreground bg-transparent text-foreground hover:bg-foreground hover:text-background aria-expanded:bg-foreground aria-expanded:text-background",
        /** High-contrast pill on light surfaces (header Start a Project). */
        inverse:
          "border-inverse bg-inverse text-inverse-foreground hover:bg-inverse/85",
        /** Outline for use on an inverse band (final CTA). */
        "inverse-outline":
          "border-inverse-foreground bg-transparent text-inverse-foreground hover:bg-inverse-foreground hover:text-inverse",
        secondary:
          "border-transparent bg-secondary text-secondary-foreground hover:bg-secondary/80 aria-expanded:bg-secondary/80",
        ghost:
          "border-transparent bg-transparent text-foreground hover:bg-muted aria-expanded:bg-muted",
        destructive:
          "border-transparent bg-destructive text-destructive-foreground hover:bg-destructive/90",
        link: "border-transparent bg-transparent text-accent-text underline-offset-4 hover:underline",
      },
      size: {
        xs: "min-h-7 gap-1 px-2.5 py-1 text-caption",
        sm: "min-h-9 gap-1.5 px-3.5 py-1.5",
        default: "min-h-11 px-5 py-2",
        lg: "min-h-12 px-6 py-2.5",
        "icon-xs": "size-7 shrink-0",
        "icon-sm": "size-9 shrink-0",
        icon: "size-11 shrink-0",
        "icon-lg": "size-12 shrink-0",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  },
);

type ButtonProps = React.ComponentProps<"button"> &
  VariantProps<typeof buttonVariants> & {
    /** Render the single child element (e.g. a Next.js Link) with button styles. */
    asChild?: boolean;
    /**
     * Pending state for async actions. Keeps the button focusable (focus is
     * not lost), sets aria-busy and aria-disabled, shows a spinner, detaches
     * onClick and renders type="button" so it cannot submit its form.
     * Forms must still guard against duplicate submission themselves.
     * Not supported with asChild.
     */
    loading?: boolean;
  };

function Button({
  className,
  variant = "default",
  size = "default",
  asChild = false,
  loading = false,
  onClick,
  children,
  ...props
}: ButtonProps) {
  const Comp = asChild ? Slot.Root : "button";
  const isLoading = loading && !asChild;

  return (
    <Comp
      {...props}
      data-slot="button"
      data-variant={variant}
      data-size={size}
      data-loading={isLoading || undefined}
      aria-busy={isLoading || undefined}
      aria-disabled={isLoading || props["aria-disabled"] || undefined}
      className={cn(buttonVariants({ variant, size, className }))}
      // While loading: type="button" stops form submission and the click
      // handler is detached, without a wrapper function, so Button stays
      // usable from Server Components.
      type={isLoading ? "button" : props.type}
      onClick={isLoading ? undefined : onClick}
    >
      {isLoading ? (
        <>
          <Loader2Icon aria-hidden="true" className="animate-spin" />
          {children}
        </>
      ) : (
        children
      )}
    </Comp>
  );
}

export { Button, buttonVariants, type ButtonProps };

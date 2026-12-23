import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { Slot } from "radix-ui";

import { cn } from "@/lib/utils";

/*
 * Badge (shadcn/ui base, customised): small uppercase status label, for
 * example discipline tags or the required "Concept" label on concept
 * projects. Static by default; with asChild it can wrap a link, which then
 * gets the global focus outline and a hover state.
 */
const badgeVariants = cva(
  [
    "inline-flex min-h-6 w-fit max-w-full items-center justify-center gap-1 rounded-sm border px-2 py-0.5 text-center",
    "text-caption font-semibold tracking-wider uppercase",
    "transition-colors duration-(--duration-fast)",
    "[&>svg]:pointer-events-none [&>svg]:size-3!",
  ].join(" "),
  {
    variants: {
      variant: {
        default:
          "border-primary-border bg-primary text-primary-foreground [a]:hover:bg-primary/85",
        secondary:
          "border-transparent bg-secondary text-secondary-foreground [a]:hover:bg-secondary/80",
        outline:
          "border-foreground bg-transparent text-foreground [a]:hover:bg-foreground [a]:hover:text-background",
        success:
          "border-transparent bg-success text-success-foreground [a]:hover:bg-success/90",
        destructive:
          "border-transparent bg-destructive text-destructive-foreground [a]:hover:bg-destructive/90",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  },
);

function Badge({
  className,
  variant = "default",
  asChild = false,
  ...props
}: React.ComponentProps<"span"> &
  VariantProps<typeof badgeVariants> & { asChild?: boolean }) {
  const Comp = asChild ? Slot.Root : "span";

  return (
    <Comp
      data-slot="badge"
      data-variant={variant}
      className={cn(badgeVariants({ variant }), className)}
      {...props}
    />
  );
}

export { Badge, badgeVariants };

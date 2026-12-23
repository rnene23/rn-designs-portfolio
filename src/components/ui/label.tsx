"use client";

import * as React from "react";
import { Label as LabelPrimitive } from "radix-ui";

import { cn } from "@/lib/utils";

/*
 * Label (shadcn/ui base, customised). Associates with a control through
 * htmlFor; dims with the disabled-foreground token when its peer control
 * or a data-disabled group is disabled.
 */
function Label({
  className,
  ...props
}: React.ComponentProps<typeof LabelPrimitive.Root>) {
  return (
    <LabelPrimitive.Root
      data-slot="label"
      className={cn(
        "flex items-center gap-2 text-caption font-semibold text-foreground select-none",
        "peer-disabled:cursor-not-allowed peer-disabled:text-disabled-foreground",
        "group-data-[disabled=true]:pointer-events-none group-data-[disabled=true]:text-disabled-foreground",
        className,
      )}
      {...props}
    />
  );
}

export { Label };

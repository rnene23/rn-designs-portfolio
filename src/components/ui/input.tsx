import * as React from "react";

import { fieldClasses } from "@/components/ui/styles";
import { cn } from "@/lib/utils";

/*
 * Input (shadcn/ui base, customised). 44px tall, body text size (≥16px, so
 * iOS does not zoom on focus). Pair with <Label htmlFor>; mark errors with
 * aria-invalid plus aria-describedby pointing at the visible message.
 */
function Input({ className, type, ...props }: React.ComponentProps<"input">) {
  return (
    <input
      type={type}
      data-slot="input"
      className={cn(
        fieldClasses,
        "min-h-11 px-3 py-2 leading-6",
        "file:mr-3 file:inline-flex file:h-7 file:border-0 file:bg-transparent file:text-button file:text-foreground",
        className,
      )}
      {...props}
    />
  );
}

export { Input };

import * as React from "react";

import { fieldClasses } from "@/components/ui/styles";
import { cn } from "@/lib/utils";

/*
 * Textarea (shadcn/ui base, customised). Grows with its content
 * (field-sizing) from a 7rem minimum and can be resized vertically.
 */
function Textarea({ className, ...props }: React.ComponentProps<"textarea">) {
  return (
    <textarea
      data-slot="textarea"
      className={cn(
        fieldClasses,
        "flex field-sizing-content min-h-28 resize-y px-3 py-2.5",
        className,
      )}
      {...props}
    />
  );
}

export { Textarea };

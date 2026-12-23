import * as React from "react";

import { cn } from "@/lib/utils";

type ContainerElement = "div" | "header" | "footer" | "main" | "nav";

type ContainerProps = React.ComponentProps<"div"> & {
  /** Element to render; defaults to div. */
  as?: ContainerElement;
};

/*
 * Container: centres content at the page maximum (max-w-page, 1440px
 * including padding) with the responsive page padding (px-page-padding:
 * 20 / 32 / 64px). Combine with `layout-grid` for column layouts.
 */
function Container({ as: Comp = "div", className, ...props }: ContainerProps) {
  return (
    <Comp
      data-slot="container"
      className={cn("mx-auto w-full max-w-page px-page-padding", className)}
      {...props}
    />
  );
}

export { Container, type ContainerProps };

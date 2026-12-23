import type { LucideIcon } from "lucide-react";
import Link from "next/link";

import { cn } from "@/lib/utils";

type ServiceCardProps = {
  /** Lucide icon component, rendered decoratively. */
  icon: LucideIcon;
  title: string;
  description: string;
  /** Optional detail link; the whole card becomes one link. */
  href?: string;
  /** Heading element for the title. Default h3. */
  headingLevel?: "h2" | "h3" | "h4";
  className?: string;
};

/*
 * Service group card (mockup "Our creative services"): accent icon, title
 * and description, without a border. With href the title link is stretched
 * over the card and underlines on hover. Server Component.
 */
function ServiceCard({
  icon: Icon,
  title,
  description,
  href,
  headingLevel: Heading = "h3",
  className,
}: ServiceCardProps) {
  return (
    <article
      data-slot="service-card"
      className={cn(
        "group/card relative flex flex-col gap-3 rounded-sm",
        href &&
          "has-[a:focus-visible]:outline-2 has-[a:focus-visible]:outline-offset-4 has-[a:focus-visible]:outline-focus",
        className,
      )}
    >
      <Icon aria-hidden="true" className="size-8 text-accent-text" strokeWidth={1.5} />
      <Heading className="text-h4">
        {href ? (
          <Link
            href={href}
            className="underline-offset-4 after:absolute after:inset-0 focus-visible:outline-none group-hover/card:underline"
          >
            {title}
          </Link>
        ) : (
          title
        )}
      </Heading>
      <p className="text-muted-foreground">{description}</p>
    </article>
  );
}

export { ServiceCard, type ServiceCardProps };

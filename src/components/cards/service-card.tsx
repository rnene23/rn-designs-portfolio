import type { LucideIcon } from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

type ServiceCardProps = {
  /** Lucide icon component, rendered decoratively. */
  icon: LucideIcon;
  title: string;
  description: string;
  /** Optional list of the disciplines in this group (Step 6.5). */
  items?: readonly ReactNode[];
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
  items,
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
      <Icon
        aria-hidden="true"
        className="size-8 text-accent-text"
        strokeWidth={1.5}
      />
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
      {items && items.length > 0 && (
        <ul role="list" className="mt-1 flex flex-col gap-2">
          {items.map((item, index) => (
            <li
              key={index}
              className="flex items-center gap-3 font-heading font-medium"
            >
              <span
                aria-hidden="true"
                className="h-0.5 w-4 shrink-0 bg-accent-text"
              />
              {item}
            </li>
          ))}
        </ul>
      )}
    </article>
  );
}

export { ServiceCard, type ServiceCardProps };

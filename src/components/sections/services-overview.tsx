import { ArrowRightIcon } from "lucide-react";
import Link from "next/link";
import * as React from "react";

import { Section } from "@/components/layout/section";
import { ServicesBento } from "@/components/sections/services-bento";
import type { ServiceGroup } from "@/content/services";

type ServicesOverviewProps = {
  groups: readonly ServiceGroup[];
  title: string;
  description?: React.ReactNode;
  /** Services page; omit to hide the link. */
  servicesHref?: string;
  headingId?: string;
  className?: string;
};

/*
 * Services overview (EP-03 Step 6.5), styled to the homepage wireframe:
 * the heading, then the three service groups as an expanding bento
 * (ServicesBento, a client island; Option A chosen 23 Dec 2026). This wrapper stays a Server Component and passes only
 * serialisable data, so the groups' icon components never cross the
 * client boundary.
 */
function ServicesOverview({
  groups,
  title,
  description,
  servicesHref,
  headingId = "services-title",
  className,
}: ServicesOverviewProps) {
  return (
    <Section
      spacing="compact"
      aria-labelledby={headingId}
      className={className}
    >
      <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-3">
        <div className="flex flex-col gap-3">
          <h2
            data-reveal=""
            id={headingId}
            className="text-h1 tracking-[-0.035em]"
          >
            {title}
          </h2>
          {description && (
            <p className="max-w-prose-width text-muted-foreground">
              {description}
            </p>
          )}
        </div>
        {servicesHref && (
          <Link
            href={servicesHref}
            className="inline-flex min-h-11 items-center gap-2 rounded-sm text-caption font-semibold underline-offset-4 hover:underline"
          >
            Explore services
            <ArrowRightIcon aria-hidden="true" className="size-4" />
          </Link>
        )}
      </div>
      <ServicesBento
        className="mt-8 md:mt-10"
        items={groups.map(
          ({ id, title: groupTitle, description: text, services }) => ({
            id,
            title: groupTitle,
            description: text,
            services,
          }),
        )}
      />
    </Section>
  );
}

export { ServicesOverview, type ServicesOverviewProps };

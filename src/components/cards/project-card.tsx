import { ArrowUpRightIcon, ImageIcon } from "lucide-react";
import Image, { type StaticImageData } from "next/image";
import Link from "next/link";

import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

type ProjectCardImage = {
  src: string | StaticImageData;
  /** Describe the visual; use "" only if it is purely decorative. */
  alt: string;
};

type ProjectCardProps = {
  title: string;
  /** Discipline or category, e.g. "Mobile application". */
  category: string;
  summary: string;
  /**
   * Case-study link. Omit while the page does not exist: the card is then
   * not a link and says "Case study coming soon" (Step 6.4).
   */
  href?: string;
  /** Authorized visual. Omit to show the labelled placeholder. */
  image?: ProjectCardImage;
  /** "concept" shows a visible Concept label (PRD: label concept work). */
  status?: "authorized" | "concept";
  /** Heading element for the title. Default h3. */
  headingLevel?: "h2" | "h3" | "h4";
  /** next/image sizes; the default matches the 1 / 2 / 4-per-row grid. */
  sizes?: string;
  /** Preload the image (for cards visible on first paint). */
  preload?: boolean;
  /**
   * media (default): image card with text on a dark scrim.
   * tile: a coloured bento tile (homepage wireframe) with a Concept pill at
   * the top and the title at the bottom; an image, if given, fills the
   * upper area.
   */
  variant?: "media" | "tile";
  /** Tile colour (tile variant only). */
  tone?: ProjectCardTone;
  className?: string;
};

type ProjectCardTone = "inverse" | "surface" | "secondary" | "primary";

const toneClasses: Record<
  ProjectCardTone,
  { card: string; muted: string; pill: string }
> = {
  inverse: {
    card: "bg-inverse text-inverse-foreground",
    muted: "text-inverse-muted",
    pill: "bg-primary text-primary-foreground",
  },
  surface: {
    card: "bg-surface text-surface-foreground",
    muted: "text-muted-foreground",
    pill: "bg-inverse text-inverse-foreground",
  },
  secondary: {
    card: "bg-secondary text-secondary-foreground",
    muted: "text-muted-foreground",
    pill: "bg-surface text-surface-foreground",
  },
  primary: {
    card: "bg-primary text-primary-foreground",
    muted: "text-primary-foreground",
    pill: "bg-surface text-surface-foreground",
  },
};

/*
 * Featured work card from the mockup: a tall media card with the text on a
 * dark scrim. The whole card is one link (the title's link is stretched over
 * the card), so it is a single Tab stop whose name is the project title.
 * Text sits on at least 90% scrim, so its contrast does not depend on the
 * photograph, in either theme. Server Component.
 */
function ProjectCard({
  title,
  category,
  summary,
  href,
  image,
  status = "authorized",
  headingLevel: Heading = "h3",
  sizes = "(width >= 64rem) 25vw, (width >= 48rem) 50vw, 100vw",
  preload = false,
  variant = "media",
  tone = "surface",
  className,
}: ProjectCardProps) {
  if (variant === "tile") {
    const colours = toneClasses[tone];
    return (
      <article
        data-slot="project-card"
        data-variant="tile"
        className={cn(
          "group/card relative isolate flex aspect-[5/4] flex-col justify-between gap-4 overflow-hidden rounded-tile p-5 shadow-tile md:aspect-4/5 md:p-6 lg:aspect-3/4",
          "has-[a:focus-visible]:outline-2 has-[a:focus-visible]:outline-offset-2 has-[a:focus-visible]:outline-focus",
          colours.card,
          className,
        )}
      >
        {image && (
          <div className="absolute inset-x-0 top-0 -z-10 h-3/5">
            <Image
              src={image.src}
              alt={image.alt}
              fill
              sizes={sizes}
              preload={preload}
              className="object-cover transition-transform duration-(--duration-medium) ease-emphasized group-hover/card:scale-[1.04]"
            />
          </div>
        )}
        {status === "concept" ? (
          <span
            className={cn(
              "self-start rounded-full px-2.5 py-1 text-[0.6875rem] leading-none font-bold tracking-wider uppercase",
              colours.pill,
            )}
          >
            Concept
          </span>
        ) : (
          <span />
        )}
        {href && (
          <ArrowUpRightIcon
            aria-hidden="true"
            className={cn(
              "absolute top-5 right-5 size-10 rounded-full p-2.5 md:top-6 md:right-6",
              "scale-75 opacity-0 transition-[scale,opacity,rotate] duration-(--duration-regular) ease-emphasized",
              "group-hover/card:scale-100 group-hover/card:rotate-45 group-hover/card:opacity-100 group-has-[a:focus-visible]/card:scale-100 group-has-[a:focus-visible]/card:opacity-100",
              colours.pill,
            )}
          />
        )}
        <div className="flex flex-col gap-1.5">
          <Heading className="text-[length:clamp(1.25rem,0.45rem+1.45vw,1.875rem)] leading-[1.08] font-bold">
            {href ? (
              <Link
                href={href}
                className="after:absolute after:inset-0 after:z-10 focus-visible:outline-none"
              >
                {title}
              </Link>
            ) : (
              title
            )}
          </Heading>
          <p className={cn("text-caption", colours.muted)}>{category}</p>
        </div>
      </article>
    );
  }

  return (
    <article
      data-slot="project-card"
      className={cn(
        "group/card relative isolate flex aspect-4/5 flex-col justify-end overflow-hidden rounded-md bg-surface text-scrim-foreground lg:aspect-3/5",
        "has-[a:focus-visible]:outline-2 has-[a:focus-visible]:outline-offset-2 has-[a:focus-visible]:outline-focus",
        className,
      )}
    >
      <div className="absolute inset-0 -z-10">
        {image ? (
          <Image
            src={image.src}
            alt={image.alt}
            fill
            sizes={sizes}
            preload={preload}
            className="object-cover transition-transform duration-(--duration-medium) ease-emphasized group-hover/card:scale-[1.03]"
          />
        ) : (
          <div className="flex h-full flex-col items-center justify-start gap-2 bg-muted pt-[18%] text-muted-foreground">
            <ImageIcon
              aria-hidden="true"
              className="size-8"
              strokeWidth={1.5}
            />
            <span className="text-caption">Image placeholder</span>
          </div>
        )}
      </div>

      <div
        className={cn(
          "relative flex flex-col gap-2 bg-scrim/90 p-5 pt-3",
          "before:pointer-events-none before:absolute before:inset-x-0 before:bottom-full before:h-20 before:bg-linear-to-t before:from-scrim/90 before:to-transparent",
        )}
      >
        <div className="flex flex-wrap items-center gap-2">
          <p className="text-caption text-scrim-muted">{category}</p>
          {status === "concept" && (
            <Badge
              variant="outline"
              className="border-scrim-foreground text-scrim-foreground"
            >
              Concept
            </Badge>
          )}
        </div>
        <Heading className="text-h4 text-scrim-foreground">
          {href ? (
            <Link
              href={href}
              className="after:absolute after:inset-0 after:z-10 focus-visible:outline-none"
            >
              {title}
            </Link>
          ) : (
            title
          )}
        </Heading>
        <div className="flex items-end justify-between gap-4">
          <p className="text-caption text-scrim-muted">{summary}</p>
          {href && (
            <ArrowUpRightIcon
              aria-hidden="true"
              className="size-5 shrink-0 text-accent transition-transform duration-(--duration-fast) group-hover/card:translate-x-0.5 group-hover/card:-translate-y-0.5"
            />
          )}
        </div>
        {!href && (
          <p className="text-caption font-semibold text-scrim-foreground">
            Case study coming soon
          </p>
        )}
      </div>
    </article>
  );
}

export {
  ProjectCard,
  type ProjectCardImage,
  type ProjectCardProps,
  type ProjectCardTone,
};

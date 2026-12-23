import { PlaceholderAction } from "@/app/design-system/_components/placeholder-action";
import { cn } from "@/lib/utils";

/*
 * Site-wide calls to action (EP-03 Step 6.9). Every page uses these two
 * components, so the behaviour changes in one place.
 *
 * PENDING, both are placeholders today and must be replaced before release:
 * - Start a Project → the reusable enquiry modal (EP-05, RN-006).
 * - Request My Résumé → a mailto draft to the approved professional address
 *   plus an accessible copy-address fallback (RN-015). No approved address
 *   has been supplied, so none is invented here.
 * Each opens a dialog saying the feature is not built yet; nothing is
 * submitted and no email is opened. Both may render more than once per page
 * (Header bar and mobile menu), so they use no fixed ids.
 *
 * tone (homepage wireframe): "default" sits on the page or a surface tile;
 * "header" is the black pill in the floating header; "inverse" sits on a
 * dark (inverse) band. All are pill shaped.
 */
type CTAProps = {
  tone?: "default" | "header" | "inverse";
  className?: string;
};

const pill = cn(
  "rounded-full px-6",
  // Arrow nudges up-right on hover; slight press on click (motion allowed).
  "[&_svg]:transition-transform [&_svg]:duration-(--duration-regular) [&_svg]:ease-emphasized",
  "motion-safe:hover:[&_svg]:translate-x-0.5 motion-safe:hover:[&_svg]:-translate-y-0.5",
  "motion-safe:transition-[color,background-color,border-color,scale] motion-safe:active:scale-[0.97]",
);

export function StartProjectCTA({ tone = "default", className }: CTAProps) {
  return (
    <PlaceholderAction
      label="Start a Project"
      variant={tone === "header" ? "inverse" : "default"}
      className={cn(pill, className)}
    />
  );
}

export function RequestResumeCTA({ tone = "default", className }: CTAProps) {
  return (
    <PlaceholderAction
      label="Request My Résumé"
      variant={tone === "inverse" ? "inverse-outline" : "outline"}
      className={cn(pill, className)}
    />
  );
}

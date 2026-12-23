import { ArrowUpRightIcon, MenuIcon, PlusIcon, XIcon } from "lucide-react";
import Link from "next/link";

import { BrandLink } from "@/components/navigation/brand-link";
import { NavigationLink } from "@/components/navigation/navigation-link";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";
import { Textarea } from "@/components/ui/textarea";
import { ThemeSwitch } from "@/features/theme/theme-switch";

import { Example, Group, Subsection } from "./showcase-ui";

export const atomsSubsections = [
  { id: "button", title: "Button" },
  { id: "badge", title: "Badge" },
  { id: "form-controls", title: "Form controls" },
  { id: "theme-switch", title: "Theme switch" },
  { id: "links", title: "Links" },
  { id: "separator", title: "Separator" },
] as const;

const variants = ["default", "outline", "secondary", "ghost", "destructive", "link"] as const;
const sizes = ["xs", "sm", "default", "lg"] as const;

export function Atoms() {
  return (
    <Group
      id="atoms"
      title="Atoms"
      description="shadcn/ui primitives restyled with the RN tokens (src/components/ui), plus the theme switch and link atoms. Hover, press or Tab through each example to see its interactive states."
      subsections={atomsSubsections}
    >
      <Subsection
        id="button"
        title="Button"
        description="Variants share one base: 44px default height, visible focus outline, 1px press offset. Use default for Start a Project and outline for Request My Résumé."
      >
        <Example label="Variants" contentClassName="gap-3">
          {variants.map((variant) => (
            <Button key={variant} variant={variant}>
              {variant === "default" ? "Start a Project" : `${variant[0].toUpperCase()}${variant.slice(1)}`}
              {variant === "default" && <ArrowUpRightIcon aria-hidden="true" />}
            </Button>
          ))}
        </Example>
        <Example label="Sizes" contentClassName="gap-3">
          {sizes.map((size) => (
            <Button key={size} size={size} variant="outline">
              Size {size}
            </Button>
          ))}
          <Button size="icon-xs" variant="outline" aria-label="Add (extra small)">
            <PlusIcon />
          </Button>
          <Button size="icon-sm" variant="outline" aria-label="Add (small)">
            <PlusIcon />
          </Button>
          <Button size="icon" variant="ghost" aria-label="Open sample menu">
            <MenuIcon />
          </Button>
          <Button size="icon-lg" variant="secondary" aria-label="Close sample">
            <XIcon />
          </Button>
        </Example>
        <Example label="States" contentClassName="gap-3">
          <Button>Default</Button>
          <Button disabled>Disabled</Button>
          <Button variant="outline" disabled>
            Disabled outline
          </Button>
          <Button loading>Sending</Button>
          <Button variant="outline" aria-invalid="true">
            Invalid
          </Button>
          <Button asChild variant="link">
            <Link href="#button">Link styled as button (asChild)</Link>
          </Button>
        </Example>
      </Subsection>

      <Subsection id="badge" title="Badge" description="Static labels; use outline for the required Concept label.">
        <Example label="Variants" contentClassName="gap-3">
          <Badge>Default</Badge>
          <Badge variant="secondary">Secondary</Badge>
          <Badge variant="outline">Concept</Badge>
          <Badge variant="success">Success</Badge>
          <Badge variant="destructive">Destructive</Badge>
          <Badge asChild variant="outline">
            <a href="#badge">Linked badge</a>
          </Badge>
        </Example>
      </Subsection>

      <Subsection
        id="form-controls"
        title="Form controls"
        description="Fields use body-size text (16px or more), a 3:1 boundary, and darken on hover and focus. Molecules › FormField adds help text and error wiring."
      >
        <Example label="Input" contentClassName="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          <div className="flex min-w-0 flex-col gap-2">
            <Label htmlFor="atom-input">Default</Label>
            <Input id="atom-input" placeholder="Placeholder text" />
          </div>
          <div className="flex min-w-0 flex-col gap-2">
            <Label htmlFor="atom-input-filled">Filled</Label>
            <Input id="atom-input-filled" defaultValue="Sample value" />
          </div>
          <div className="flex min-w-0 flex-col gap-2">
            <Label htmlFor="atom-input-invalid">Invalid</Label>
            <Input id="atom-input-invalid" aria-invalid="true" defaultValue="name@" />
          </div>
          <div className="group flex min-w-0 flex-col gap-2" data-disabled="true">
            <Label htmlFor="atom-input-disabled">Disabled</Label>
            <Input id="atom-input-disabled" disabled defaultValue="Unavailable" />
          </div>
          <div className="flex min-w-0 flex-col gap-2">
            <Label htmlFor="atom-input-readonly">Read only</Label>
            <Input id="atom-input-readonly" readOnly defaultValue="Read-only value" />
          </div>
        </Example>
        <Example label="Textarea" contentClassName="grid gap-5 sm:grid-cols-2">
          <div className="flex min-w-0 flex-col gap-2">
            <Label htmlFor="atom-textarea">Default (grows with content)</Label>
            <Textarea id="atom-textarea" placeholder="Sample project description" />
          </div>
          <div className="group flex min-w-0 flex-col gap-2" data-disabled="true">
            <Label htmlFor="atom-textarea-disabled">Disabled</Label>
            <Textarea id="atom-textarea-disabled" disabled defaultValue="Unavailable" />
          </div>
        </Example>
        <Example label="Select" contentClassName="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          <div className="flex min-w-0 flex-col gap-2">
            <Label htmlFor="atom-select">Default</Label>
            <Select>
              <SelectTrigger id="atom-select" className="w-full">
                <SelectValue placeholder="Select a sample option" />
              </SelectTrigger>
              <SelectContent>
                <SelectGroup>
                  <SelectLabel>Sample options</SelectLabel>
                  <SelectItem value="one">Sample option one</SelectItem>
                  <SelectItem value="two">Sample option two</SelectItem>
                  <SelectItem value="three" disabled>
                    Unavailable option
                  </SelectItem>
                </SelectGroup>
              </SelectContent>
            </Select>
          </div>
          <div className="flex min-w-0 flex-col gap-2">
            <Label htmlFor="atom-select-sm">Small</Label>
            <Select defaultValue="one">
              <SelectTrigger id="atom-select-sm" size="sm" className="w-full">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="one">Sample option one</SelectItem>
                <SelectItem value="two">Sample option two</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="group flex min-w-0 flex-col gap-2" data-disabled="true">
            <Label htmlFor="atom-select-disabled">Disabled</Label>
            <Select disabled>
              <SelectTrigger id="atom-select-disabled" className="w-full">
                <SelectValue placeholder="Unavailable" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="one">Sample option one</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </Example>
      </Subsection>

      <Subsection
        id="theme-switch"
        title="Theme switch"
        description='A switch named "Dark theme": Tab to focus, Space or Enter to toggle. The same component appears in the footer and the mobile menu.'
      >
        <Example label="ThemeSwitch">
          <ThemeSwitch />
        </Example>
      </Subsection>

      <Subsection
        id="links"
        title="Links"
        description="NavigationLink marks the current route with aria-current and an accent underline. The link to this page is current."
      >
        <Example label="NavigationLink · inline" contentClassName="gap-8">
          <NavigationLink href="/design-system">This page (current)</NavigationLink>
          <NavigationLink href="/projects">Projects</NavigationLink>
          <NavigationLink href="/about">About</NavigationLink>
        </Example>
        <Example label="NavigationLink · block" contentClassName="flex-col items-stretch gap-1">
          <NavigationLink href="/design-system" variant="block">
            This page (current)
          </NavigationLink>
          <NavigationLink href="/contact" variant="block">
            Contact
          </NavigationLink>
        </Example>
        <Example label="BrandLink (placeholder wordmark)">
          <BrandLink />
        </Example>
      </Subsection>

      <Subsection id="separator" title="Separator" description="Decorative 1px rule in the border colour.">
        <Example label="Horizontal and vertical" contentClassName="flex-col items-stretch">
          <p className="text-caption text-muted-foreground">Above</p>
          <Separator />
          <div className="flex h-8 items-center gap-4 text-caption text-muted-foreground">
            Left <Separator orientation="vertical" /> Right
          </div>
        </Example>
      </Subsection>
    </Group>
  );
}

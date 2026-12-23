import type { Metadata } from "next";
import { ArrowUpRightIcon, MenuIcon } from "lucide-react";
import { notFound } from "next/navigation";

import { Container } from "@/components/layout/container";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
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
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Textarea } from "@/components/ui/textarea";
import { ThemeSwitch } from "@/features/theme/theme-switch";

/*
 * Development-only preview of the shadcn/ui primitives (EP-02 Step 5.6).
 * Served by `next dev` at /dev/components; production builds render 404
 * with noindex and no page title. Placeholder copy only.
 */

const isProduction = process.env.NODE_ENV === "production";

export const metadata: Metadata = {
  title: isProduction ? undefined : "Component preview (development only)",
  robots: { index: false, follow: false },
};

const variants = [
  "default",
  "outline",
  "secondary",
  "ghost",
  "destructive",
  "link",
] as const;

export default function ComponentPreviewPage() {
  if (isProduction) {
    notFound();
  }

  return (
    <Container as="main" className="flex flex-col gap-12 py-12">
      <header className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-caption text-muted-foreground">
            Development only · not built for production
          </p>
          <h1>Component preview</h1>
        </div>
        <ThemeSwitch />
      </header>

      <section aria-labelledby="buttons" className="flex flex-col gap-4">
        <h2 id="buttons" className="text-h3">
          Button
        </h2>
        <div className="flex flex-wrap items-center gap-3" data-testid="variants">
          {variants.map((variant) => (
            <Button key={variant} variant={variant}>
              {variant}
            </Button>
          ))}
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <Button>
            Start a Project <ArrowUpRightIcon aria-hidden="true" />
          </Button>
          <Button variant="outline">Request My Résumé</Button>
          <Button size="xs">xs</Button>
          <Button size="sm">sm</Button>
          <Button size="lg">lg</Button>
          <Button size="icon" variant="outline" aria-label="Open menu">
            <MenuIcon aria-hidden="true" />
          </Button>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <Button disabled data-testid="disabled-button">
            Disabled
          </Button>
          <Button variant="outline" disabled>
            Disabled outline
          </Button>
          <Button loading data-testid="loading-button">
            Sending
          </Button>
          <Button aria-invalid="true" variant="outline">
            Invalid
          </Button>
        </div>
      </section>

      <Separator />

      <section aria-labelledby="fields" className="flex flex-col gap-6">
        <h2 id="fields" className="text-h3">
          Fields
        </h2>
        <div className="grid gap-6 md:grid-cols-2">
          <div className="flex flex-col gap-2">
            <Label htmlFor="demo-name">Full name</Label>
            <Input id="demo-name" placeholder="Your name" autoComplete="off" />
          </div>
          <div className="flex flex-col gap-2">
            <Label htmlFor="demo-email">Email</Label>
            <Input
              id="demo-email"
              type="email"
              defaultValue="not-an-email"
              aria-invalid="true"
              aria-describedby="demo-email-error"
            />
            <p id="demo-email-error" className="text-caption text-destructive">
              Enter a valid email address.
            </p>
          </div>
          <div className="flex flex-col gap-2">
            <Label htmlFor="demo-service">Service required</Label>
            <Select>
              <SelectTrigger id="demo-service">
                <SelectValue placeholder="Choose a service" />
              </SelectTrigger>
              <SelectContent>
                <SelectGroup>
                  <SelectLabel>Services</SelectLabel>
                  <SelectItem value="product">Product design</SelectItem>
                  <SelectItem value="uxui">UX/UI design</SelectItem>
                  <SelectItem value="frontend">Front-end development</SelectItem>
                  <SelectItem value="other" disabled>
                    Unavailable option
                  </SelectItem>
                </SelectGroup>
              </SelectContent>
            </Select>
          </div>
          <div className="flex flex-col gap-2">
            <Label htmlFor="demo-disabled">Disabled field</Label>
            <Input id="demo-disabled" disabled placeholder="Unavailable" />
          </div>
          <div className="flex flex-col gap-2 md:col-span-2">
            <Label htmlFor="demo-message">Project description</Label>
            <Textarea id="demo-message" placeholder="Tell me about the project" />
          </div>
        </div>
      </section>

      <Separator />

      <section aria-labelledby="badges" className="flex flex-col gap-4">
        <h2 id="badges" className="text-h3">
          Badge
        </h2>
        <div className="flex flex-wrap items-center gap-3">
          <Badge>Default</Badge>
          <Badge variant="secondary">UX/UI</Badge>
          <Badge variant="outline">Concept</Badge>
          <Badge variant="success">Live</Badge>
          <Badge variant="destructive">Error</Badge>
        </div>
      </section>

      <Separator />

      <section aria-labelledby="overlays" className="flex flex-col gap-4">
        <h2 id="overlays" className="text-h3">
          Dialog and Sheet
        </h2>
        <div className="flex flex-wrap gap-3">
          <Dialog>
            <DialogTrigger asChild>
              <Button variant="outline" data-testid="dialog-trigger">
                Open dialog
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Example dialog</DialogTitle>
                <DialogDescription>
                  Focus is trapped here. Press Escape or Close to return to the
                  trigger.
                </DialogDescription>
              </DialogHeader>
              <div className="flex flex-col gap-2">
                <Label htmlFor="dialog-field">Field inside dialog</Label>
                <Input id="dialog-field" />
              </div>
              <DialogFooter>
                <DialogClose asChild>
                  <Button variant="outline">Cancel</Button>
                </DialogClose>
                <Button>Continue</Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
          <Sheet>
            <SheetTrigger asChild>
              <Button variant="outline" data-testid="sheet-trigger">
                Open sheet
              </Button>
            </SheetTrigger>
            <SheetContent>
              <SheetHeader>
                <SheetTitle>Example sheet</SheetTitle>
                <SheetDescription>
                  Edge panel for the mobile navigation.
                </SheetDescription>
              </SheetHeader>
            </SheetContent>
          </Sheet>
        </div>
      </section>
    </Container>
  );
}

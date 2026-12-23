import { MobileNavigation } from "@/components/navigation/mobile-navigation";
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
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { headerNavigation } from "@/content/navigation";

import { PlaceholderAction } from "./placeholder-action";
import { Example, Group, Subsection } from "./showcase-ui";

export const organismsSubsections = [
  { id: "header", title: "Header" },
  { id: "mobile-navigation", title: "MobileNavigation" },
  { id: "footer", title: "Footer" },
  { id: "dialog", title: "Dialog" },
  { id: "sheet", title: "Sheet" },
] as const;

export function Organisms() {
  return (
    <Group
      id="organisms"
      title="Organisms"
      description="Complete interface sections. The header at the top of this page and the footer at the bottom are the live Header and Footer components; they are not yet in the public site layout (EP-03)."
      subsections={organismsSubsections}
    >
      <Subsection
        id="header"
        title="Header"
        description={
          <>
            The page header is the live Header with a skip link, the RN. home link, Projects /
            About / Contact and a Start a Project action. From 768px the links are inline; below
            768px they move into the mobile menu, and the action moves into the menu below 640px.{" "}
            <a href="#page-top" className="underline underline-offset-4">
              Go to the page header
            </a>
            .
          </>
        }
      >
        <Example label="Keyboard order" contentClassName="block">
          <ol className="list-decimal pl-5 text-caption text-muted-foreground">
            <li>Skip to content (visible on focus)</li>
            <li>RN Designs home</li>
            <li>Projects, About, Contact (desktop) or Open menu (mobile)</li>
            <li>Start a Project</li>
          </ol>
        </Example>
      </Subsection>

      <Subsection
        id="mobile-navigation"
        title="MobileNavigation"
        description="The menu the header uses below 768px, shown here at every width. It traps focus, closes with Escape, the close button or a link, and returns focus to the button."
      >
        <Example label="Menu button">
          <MobileNavigation
            items={headerNavigation}
            closeOnDesktop={false}
            actions={<PlaceholderAction label="Start a Project" />}
          />
          <span className="text-caption text-muted-foreground">Open the sample menu</span>
        </Example>
      </Subsection>

      <Subsection
        id="footer"
        title="Footer"
        description={
          <>
            The page footer is the live Footer: wordmark and statement, Home, Services, Work,
            About, Contact and Privacy, and the theme switch. It stacks on mobile.{" "}
            <a href="#page-footer" className="underline underline-offset-4">
              Go to the page footer
            </a>
            .
          </>
        }
      >
        <p className="text-caption text-muted-foreground">
          Footer links point to routes built in EP-03 and EP-04; until then they show the
          not-found page.
        </p>
      </Subsection>

      <Subsection
        id="dialog"
        title="Dialog"
        description="Modal dialog (Radix): focus moves inside and is trapped, the page behind is hidden from assistive technology, Escape or Close returns focus to the trigger. The enquiry form will use it in EP-05."
      >
        <Example label="Sample dialog">
          <Dialog>
            <DialogTrigger asChild>
              <Button variant="outline" data-testid="ds-dialog-trigger">
                Open sample dialog
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Sample dialog</DialogTitle>
                <DialogDescription>
                  Sample content showing the dialog layout. Nothing here is submitted.
                </DialogDescription>
              </DialogHeader>
              <div className="flex flex-col gap-2">
                <Label htmlFor="ds-dialog-field">Sample field</Label>
                <Input id="ds-dialog-field" autoComplete="off" />
              </div>
              <DialogFooter>
                <DialogClose asChild>
                  <Button variant="outline">Cancel</Button>
                </DialogClose>
                <DialogClose asChild>
                  <Button>Done</Button>
                </DialogClose>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </Example>
      </Subsection>

      <Subsection
        id="sheet"
        title="Sheet"
        description="Side or bottom panel built on the same dialog behaviour, used by the mobile menu."
      >
        <Example label="Sample sheets" contentClassName="gap-3">
          {(["right", "bottom"] as const).map((side) => (
            <Sheet key={side}>
              <SheetTrigger asChild>
                <Button variant="outline" data-testid={`ds-sheet-${side}`}>
                  Open {side} sheet
                </Button>
              </SheetTrigger>
              <SheetContent side={side}>
                <SheetHeader>
                  <SheetTitle>Sample {side} sheet</SheetTitle>
                  <SheetDescription>Sample panel content.</SheetDescription>
                </SheetHeader>
                <SheetFooter className="p-5">
                  <SheetClose asChild>
                    <Button variant="outline">Close panel</Button>
                  </SheetClose>
                </SheetFooter>
              </SheetContent>
            </Sheet>
          ))}
        </Example>
      </Subsection>
    </Group>
  );
}

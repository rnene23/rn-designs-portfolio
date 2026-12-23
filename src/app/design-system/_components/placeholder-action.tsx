"use client";

import { ArrowUpRightIcon } from "lucide-react";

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

type PlaceholderActionProps = {
  label: "Start a Project" | "Request My Résumé";
  variant?: "default" | "outline" | "inverse" | "inverse-outline";
  className?: string;
};

const notes = {
  "Start a Project":
    "The enquiry form is built in EP-05 (RN-006). Nothing is submitted here.",
  "Request My Résumé":
    "The résumé request (email draft and copy-address fallback) is built in EP-03 (RN-015). No email is opened here.",
} as const;

/** Development-only stand-in for CTA behaviour that later epics deliver. */
export function PlaceholderAction({
  label,
  variant = "default",
  className,
}: PlaceholderActionProps) {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant={variant} className={className}>
          {label}
          {(variant === "default" || variant === "inverse") && (
            <ArrowUpRightIcon aria-hidden="true" />
          )}
        </Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>{label} (placeholder)</DialogTitle>
          <DialogDescription>{notes[label]}</DialogDescription>
        </DialogHeader>
        <DialogFooter>
          <DialogClose asChild>
            <Button variant="outline">Close</Button>
          </DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
